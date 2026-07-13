/**
 * API service for fetching operators from Casinos Server API
 */

const API_BASE_URL =
  import.meta.env.REACT_APP_API_URL?.replace(/\/$/, '') || 
  import.meta.env.VITE_API_URL?.replace(/\/$/, '') || 
  'http://localhost:3000'
const WEBSITE_ID =
  import.meta.env.REACT_APP_WEBSITE_ID?.trim() || 
  import.meta.env.VITE_WEBSITE_ID?.trim() || 
  '4' // ScaterPay website ID
const PLACEHOLDER_LOGO = '/assets/Images/LOGO-Subtract.svg'

/**
 * Operator type from Casinos Server API
 */
export type Operator = {
  id: number
  name: string
  logo: string | null
  description: string | null
  shortDescription: string | null
  rating: number | null
  affiliateUrl: string | null
  type: string | null
  displayOrder: number | null
  createdAt: string
  updatedAt: string
}

/**
 * Resolves the asset URL for an operator logo, falling back to a placeholder if needed.
 */
const resolveAssetUrl = (logo: string | null): string => {
  if (!logo) {
    return PLACEHOLDER_LOGO
  }

  // If logo is already a full URL, use it as is
  if (logo.startsWith('http://') || logo.startsWith('https://')) {
    return logo
  }

  // If logo is a relative path, prepend API base URL
  const normalizedPath = logo.startsWith('/') ? logo : `/${logo}`
  return `${API_BASE_URL}${normalizedPath}`
}

/**
 * Formats rating as "X.X / 5.0" if available
 */
export const formatRating = (rating: number | null): string => {
  if (rating === null || rating === undefined) {
    return 'N/A'
  }
  return `${parseFloat(rating.toString()).toFixed(1)} / 5.0`
}

/**
 * Fetches casino operators from the Casinos Server API.
 * Filters by website ID to show only ScaterPay operators.
 * Optionally filters by operator type (e.g., "Sweepstakes Casinos").
 * @param type - Optional operator type filter (e.g., "Sweepstakes Casinos", "Casinos & Sportbooks")
 * @throws {Error} If the API request fails
 */
export const fetchOperators = async (type?: string): Promise<Operator[]> => {
  const endpoint = `/public/operators`
  const url = new URL(`${API_BASE_URL}${endpoint}`)
  
  url.searchParams.append('websiteId', WEBSITE_ID)
  
  // Add type query parameter if provided
  if (type) {
    url.searchParams.append('type', type)
  }

  console.log('Fetching operators from:', url.toString())

  const response = await fetch(url.toString())

  if (!response.ok) {
    throw new Error(`Unable to load operators (${response.status})`)
  }

  const operators = (await response.json()) as Operator[]

  // Sort by displayOrder (ascending), then by rating (descending), then by createdAt
  return operators.sort((a, b) => {
    // First sort by displayOrder (null values go to the end)
    const orderA = a.displayOrder ?? 999999
    const orderB = b.displayOrder ?? 999999
    if (orderA !== orderB) {
      return orderA - orderB
    }
    
    // Then by rating (descending)
    const ratingA = a.rating ?? 0
    const ratingB = b.rating ?? 0
    if (ratingB !== ratingA) {
      return ratingB - ratingA
    }
    
    // Finally by createdAt (ascending)
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  })
}

/**
 * Fetches a single operator by ID
 * @param id - Operator ID
 * @throws {Error} If the API request fails
 */
export const fetchOperatorById = async (id: number): Promise<Operator> => {
  const endpoint = `/public/operators/${id}`
  const url = `${API_BASE_URL}${endpoint}`

  console.log('Fetching operator from:', url)

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Unable to load operator (${response.status})`)
  }

  return (await response.json()) as Operator
}

/**
 * Gets the logo URL for an operator, with fallback to placeholder
 */
export const getOperatorLogo = (operator: Operator): string => {
  return resolveAssetUrl(operator.logo)
}

