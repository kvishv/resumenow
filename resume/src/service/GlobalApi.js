const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';

const GlobalApi = {
  // Create a new resume
  CreateNewResume: async (data) => {
    try {
      const response = await fetch(`${BASE_URL}/resumes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data }),
      });
      return await response.json();
    } catch (error) {
      console.error('Error creating resume:', error);
      throw error;
    }
  },

  // Get all resumes for a user
  GetUserResumes: async (email) => {
    try {
      const response = await fetch(`${BASE_URL}/resumes/user/${email}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching user resumes:', error);
      throw error;
    }
  },

  // Get a specific resume
  GetResumeById: async (id) => {
    try {
      const response = await fetch(`${BASE_URL}/resumes/${id}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching resume:', error);
      throw error;
    }
  },

  // Update resume details
  UpdateResumeDetail: async (id, data) => {
    try {
      const response = await fetch(`${BASE_URL}/resumes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data }),
      });
      return await response.json();
    } catch (error) {
      console.error('Error updating resume:', error);
      throw error;
    }
  },

  // Delete a resume
  DeleteResume: async (id) => {
    try {
      const response = await fetch(`${BASE_URL}/resumes/${id}`, {
        method: 'DELETE',
      });
      return await response.json();
    } catch (error) {
      console.error('Error deleting resume:', error);
      throw error;
    }
  },
};

export default GlobalApi; 