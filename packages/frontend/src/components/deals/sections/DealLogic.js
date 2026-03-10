/**
 * DealJosh Logic Helper
 * Handles AI suggestions, Date formatting, and Data Validation
 */

// 1. AI Suggestion Logic (Point 4)
export const fetchAiSuggestion = async (productName, type) => {
  if (!productName) return "Please enter a product name first!";
  
  try {
      // 🛠️ CLOUD WORKSTATION URL LOGIC
      // This detects your current browser URL (e.g., 9000-...) 
      // and swaps it to the backend port (8080-...)
      const currentOrigin = window.location.origin;
      const apiBase = currentOrigin.replace('-9000-', '-8080-');
      
      const response = await fetch(
          `${apiBase}/api/v1/ai/suggest?product=${encodeURIComponent(productName)}&type=${type}`, 
          {
              method: 'GET',
              mode: 'cors',
              headers: {
                  'Content-Type': 'application/json',
              }
          }
      );

      if (!response.ok) throw new Error("Backend connection failed");

      const data = await response.json();
      return data.suggestion; // Returns the Hinglish phrase from Go backend

  } catch (error) {
      console.error("AI Fetch Error:", error);
      // Robust Fallback if backend is unreachable
      const fallbacks = {
          discount: `🔥 Dhamaka Sale! Grab this ${productName} at a price you won't believe! ✨`,
          bogo: `🛍️ Double the Joy! Buy 1 ${productName} and get 1 FREE. Today only! 🎁`,
          cashback: `💰 Shop & Save! Get instant rewards on every ${productName} purchase. 🚀`
      };
      return fallbacks[type] || `Check out our amazing deal on ${productName}!`;
  }
};

// 2. Date Formatting (Point 5)
export const formatDealDates = (startDate, endDate) => {
  if (!startDate || !endDate) return "Select Dates";
  const start = new Date(startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  const end = new Date(endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  return `${start} - ${end}`;
};

// 3. Validation Logic (Requirement 8)
export const validateDealData = (form, type) => {
  if (!form.productName) return { valid: false, msg: "Product name is required" };
  
  const specs = form.specifics || {};
  if (type === 'discount' && !specs.percent) return { valid: false, msg: "Enter discount %" };
  if (type === 'bogo' && (!specs.buy || !specs.get)) return { valid: false, msg: "Enter BOGO quantities" };
  
  return { valid: true };
};