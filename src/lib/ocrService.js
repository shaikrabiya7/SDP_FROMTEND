/**
 * OCR Service for extracting text from Aadhaar documents
 * Uses Tesseract.js for client-side OCR
 */

import Tesseract from 'tesseract.js'

/**
 * Extract text from Aadhaar document using Tesseract.js OCR
 */
export const extractTextFromAadhaar = async (file) => {
  try {
    // Use Tesseract.js to extract text from the image/PDF
    const { data: { text } } = await Tesseract.recognize(file, 'eng', {
      logger: (m) => {
        // Log progress if needed
        if (m.status === 'recognizing text') {
          console.log(`OCR Progress: ${Math.round(m.progress * 100)}%`)
        }
      },
    })

    return {
      success: true,
      extractedText: text,
    }
  } catch (error) {
    console.error('OCR Error:', error)
    return {
      success: false,
      error: error.message || 'Failed to extract text from document',
      extractedText: '',
    }
  }
}

/**
 * Parse Date of Birth from extracted text
 * Handles multiple date formats: DD-MM-YYYY, DD/MM/YYYY, MM-DD-YYYY, etc.
 */
export const parseDOBFromText = (text) => {
  if (!text) return null

  // Store original text for debugging
  const originalText = text
  
  // Normalize text - replace common OCR mistakes in date patterns only
  let normalizedText = text
  
  // Common OCR mistakes in dates:
  // - O (letter O) → 0 (zero)
  // - | (pipe) → 1 (one)
  // - I, l (capital i, lowercase L) → 1 (one)
  // - S → 5 (five)
  // - Z → 2 (two)
  
  // Replace in date-like patterns (DD-MM-YYYY or DD/MM/YYYY)
  // Match patterns like: "11-10-2007" or "Date: 11-10-2007"
  const datePattern = /(\d{0,2}[O|IlSZ]?\d{0,2}[\/\-]\d{1,2}[O|IlSZ]?\d{0,2}[\/\-]\d{4})/g
  normalizedText = normalizedText.replace(datePattern, (match) => {
    return match
      .replace(/[Oo]/g, '0')
      .replace(/\|/g, '1')
      .replace(/[Il]/g, '1')
      .replace(/[Ss]/g, '5')
      .replace(/[Zz]/g, '2')
  })

  // Common DOB patterns in Aadhaar cards (Indian format: DD-MM-YYYY)
  // Try more specific patterns first, prioritizing context around "Date of Birth"
  const patterns = [
    // Date of Birth: 11-10-2007 or 11/10/2007 (with label)
    /Date\s+of\s+Birth[:\s]+(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{4})/i,
    // DOB: 11-10-2007
    /DOB[:\s]+(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{4})/i,
    // Birth: 11-10-2007
    /Birth[:\s]+(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{4})/i,
    // Year pattern: YYYY-MM-DD or YYYY/MM/DD (ISO format, less common in Aadhaar)
    /(\d{4}[\/\-\.]\d{1,2}[\/\-\.]\d{1,2})/,
    // DD-MM-YYYY or DD/MM/YYYY (most common in Indian Aadhaar)
    // Look for patterns that look like dates (DD-MM-YYYY where DD <= 31, MM <= 12)
    /(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{4})/,
  ]

  const foundDates = []

  for (const pattern of patterns) {
    const matches = normalizedText.matchAll(new RegExp(pattern, 'gi'))
    for (const match of matches) {
      const dateStr = match[1] || match[0]
      const parts = dateStr.split(/[\/\-\.]/)
      
      if (parts.length === 3) {
        let day, month, year

        // Check if it's YYYY-MM-DD format
        if (parts[0].length === 4) {
          year = parseInt(parts[0])
          month = parseInt(parts[1])
          day = parseInt(parts[2])
        } else {
          // For Aadhaar cards, assume DD-MM-YYYY format (Indian standard)
          // This is the most common format in Indian documents
          day = parseInt(parts[0])
          month = parseInt(parts[1])
          year = parseInt(parts[2])
          
          // Validate which format it is
          // If day > 12, it MUST be DD-MM-YYYY (can't be a month)
          // If month > 12, it MUST be DD-MM-YYYY (can't be a day)
          // If both <= 12, we need to determine based on context
          
          if (day > 12 || month > 12) {
            // Definitely DD-MM-YYYY format
            // No need to swap
          } else if (day <= 12 && month <= 12) {
            // Ambiguous case - could be DD-MM-YYYY or MM-DD-YYYY
            // For Aadhaar cards, we strongly prefer DD-MM-YYYY (Indian standard)
            // But let's validate both possibilities
            
            // Try DD-MM-YYYY first (Indian format)
            const date1 = new Date(year, month - 1, day)
            const isValid1 = (
              date1.getFullYear() === year &&
              date1.getMonth() === month - 1 &&
              date1.getDate() === day &&
              date1 <= new Date() // Not in future
            )
            
            // Try MM-DD-YYYY (US format) only if DD-MM-YYYY doesn't work
            if (!isValid1) {
              const date2 = new Date(year, day - 1, month)
              const isValid2 = (
                date2.getFullYear() === year &&
                date2.getMonth() === day - 1 &&
                date2.getDate() === month &&
                date2 <= new Date()
              )
              
              if (isValid2) {
                // Swap to MM-DD-YYYY format
                const temp = day
                day = month
                month = temp
              }
            }
            // If neither works, keep DD-MM-YYYY assumption (will be validated later)
          }
        }

        // Validate date
        if (year >= 1900 && year <= new Date().getFullYear()) {
          if (month >= 1 && month <= 12) {
            if (day >= 1 && day <= 31) {
              const date = new Date(year, month - 1, day)
              
              // Double-check the date is valid
              if (
                date.getFullYear() === year &&
                date.getMonth() === month - 1 &&
                date.getDate() === day
              ) {
                foundDates.push({
                  date,
                  day,
                  month,
                  year,
                  original: dateStr,
                })
              }
            }
          }
        }
      }
    }
  }

  // Return the most likely DOB (usually the first one found, or the one closest to reasonable age)
  if (foundDates.length > 0) {
    // Sort by year (most recent first, but filter out future dates)
    const validDates = foundDates
      .filter(d => d.date <= new Date())
      .sort((a, b) => b.year - a.year)
    
    if (validDates.length > 0) {
      return validDates[0].date
    }
    
    // If no valid dates, return the first one
    return foundDates[0].date
  }

  return null
}

/**
 * Extract Aadhaar number from text
 */
export const extractAadhaarNumber = (text) => {
  // Pattern: 4 digits, space, 4 digits, space, 4 digits OR 12 consecutive digits
  const patterns = [
    /(\d{4}\s\d{4}\s\d{4})/,
    /(\d{12})/,
    /Aadhaar[:\s]+(\d{4}\s?\d{4}\s?\d{4})/i,
  ]

  for (const pattern of patterns) {
    const match = text.match(pattern)
    if (match) {
      return match[1].replace(/\s/g, '')
    }
  }

  return null
}

/**
 * Extract name from text
 */
export const extractName = (text) => {
  const pattern = /Name[:\s]+([A-Z\s]+)/i
  const match = text.match(pattern)
  if (match) {
    return match[1].trim()
  }
  return null
}

/**
 * Calculate age from date of birth
 */
export const calculateAge = (dob) => {
  if (!dob) return null
  
  const today = new Date()
  let age = today.getFullYear() - dob.getFullYear()
  const monthDiff = today.getMonth() - dob.getMonth()
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--
  }
  
  return age
}

/**
 * Process Aadhaar document and extract all information
 */
export const processAadhaarDocument = async (file) => {
  try {
    // Extract text using OCR
    const ocrResult = await extractTextFromAadhaar(file)
    
    if (!ocrResult.success) {
      return {
        success: false,
        error: 'Failed to extract text from document',
      }
    }

    const text = ocrResult.extractedText

    // Parse information
    const dob = parseDOBFromText(text)
    const aadhaarNumber = extractAadhaarNumber(text)
    const name = extractName(text)
    const age = dob ? calculateAge(dob) : null

    return {
      success: true,
      dob,
      age,
      aadhaarNumber,
      name,
      extractedText: text,
    }
  } catch (error) {
    return {
      success: false,
      error: error.message || 'Failed to process document',
    }
  }
}

/**
 * Real OCR implementation using Tesseract.js (uncomment to use)
 * 
 * import Tesseract from 'tesseract.js'
 * 
 * export const extractTextFromAadhaar = async (file) => {
 *   try {
 *     const { data: { text } } = await Tesseract.recognize(file, 'eng', {
 *       logger: m => console.log(m)
 *     })
 *     return {
 *       success: true,
 *       extractedText: text,
 *     }
 *   } catch (error) {
 *     return {
 *       success: false,
 *       error: error.message,
 *     }
 *   }
 * }
 */

