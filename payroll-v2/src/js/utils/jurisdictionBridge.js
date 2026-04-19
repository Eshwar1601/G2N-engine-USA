// ═══════════════════════════════════════════════════════════════
// JURISDICTION BRIDGE - Calls jurisdiction detector API
// ═══════════════════════════════════════════════════════════════

const JurisdictionBridge = {
  // API endpoint
  API_URL: 'http://localhost:3000/detect/batch',

  // Detect jurisdictions for home and work addresses
  async detectJurisdictions(homeAddress, workAddress) {
    if (!homeAddress || !workAddress) {
      return { error: 'Both home and work addresses required' };
    }

    try {
      const response = await fetch(this.API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          home: homeAddress,
          work: workAddress
        })
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();

      if (!data.success) {
        return { error: data.error || 'Detection failed' };
      }

      // Format results for payroll system
      return {
        success: true,
        home: this.formatResult(data.data.home),
        work: this.formatResult(data.data.work)
      };
    } catch (error) {
      console.error('Jurisdiction detection error:', error);
      return { error: error.message || 'Failed to detect jurisdictions' };
    }
  },

  // Format jurisdiction result
  formatResult(jurisdictionData) {
    if (!jurisdictionData) return null;

    const taxChain = jurisdictionData.taxChain || [];
    const taxJurisdictions = jurisdictionData.taxJurisdictions || [];

    return {
      address: jurisdictionData.address || '',
      state: this.extractState(taxJurisdictions),
      county: this.extractJurisdiction(taxJurisdictions, 'county'),
      city: this.extractJurisdiction(taxJurisdictions, 'city'),
      schoolDistrict: this.extractJurisdiction(taxJurisdictions, 'school_district'),
      taxChain: taxChain,
      taxJurisdictions: taxJurisdictions,
      meta: jurisdictionData.meta || {}
    };
  },

  // Extract state from jurisdictions
  extractState(jurisdictions) {
    const stateJurisdiction = jurisdictions.find(j => j.type === 'state');
    return stateJurisdiction ? stateJurisdiction.name : null;
  },

  // Extract specific jurisdiction by type
  extractJurisdiction(jurisdictions, type) {
    const jurisdiction = jurisdictions.find(j => j.type === type);
    return jurisdiction ? {
      name: jurisdiction.name,
      id: jurisdiction.id,
      type: jurisdiction.type
    } : null;
  },

  // Get applicable taxes based on jurisdictions
  getApplicableTaxes(homeJurisdictions, workJurisdictions) {
    const taxes = {
      state: [],
      local: []
    };

    if (workJurisdictions.taxChain) {
      workJurisdictions.taxChain.forEach(taxType => {
        if (taxType === 'state') {
          taxes.state.push('state_income_tax');
        } else if (taxType === 'city') {
          taxes.local.push('city_income_tax');
        } else if (taxType === 'county') {
          taxes.local.push('county_income_tax');
        } else if (taxType === 'school_district') {
          taxes.local.push('school_district_tax');
        }
      });
    }

    return taxes;
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = JurisdictionBridge;
}
