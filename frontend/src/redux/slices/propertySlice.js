import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  properties: [],
  selectedProperty: null,
  isLoading: false,
  error: null,
}

const propertySlice = createSlice({
  name: 'properties',
  initialState,
  reducers: {
    setProperties: (state, action) => {
      state.properties = action.payload
    },
    addProperty: (state, action) => {
      state.properties.push(action.payload)
    },
    updateProperty: (state, action) => {
      const index = state.properties.findIndex(p => p._id === action.payload._id)
      if (index !== -1) {
        state.properties[index] = action.payload
      }
    },
    deleteProperty: (state, action) => {
      state.properties = state.properties.filter(p => p._id !== action.payload)
    },
    setSelectedProperty: (state, action) => {
      state.selectedProperty = action.payload
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    clearError: (state) => {
      state.error = null
    }
  }
})

export const {
  setProperties,
  addProperty,
  updateProperty,
  deleteProperty,
  setSelectedProperty,
  setLoading,
  setError,
  clearError
} = propertySlice.actions

export default propertySlice.reducer
