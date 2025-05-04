const initialState = {
    assigned: [],
  };
  
  export const emergencyReducer = (state = initialState, action) => {
    switch (action.type) {
      case 'FETCH_ASSIGNED':
        return { ...state, assigned: action.payload };
      case 'UPDATE_STATUS':
        return {
          ...state,
          assigned: state.assigned.map((e) =>
            e._id === action.payload._id ? action.payload : e
          ),
        };
      default:
        return state;
    }
  };
  