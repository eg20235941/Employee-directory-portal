const updateEmployee = async (employees, employeeId, values) => {
  try {
    // 1. Send the updated data to the Node.js backend
    const response = await fetch(`http://localhost:5000/api/employees/${employeeId}`, {
      method: 'PUT', 
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(values)
    });

    if (response.ok) {
      const updatedPerson = await response.json();
      // 2. Update the React list with the fresh data from the database
      return employees.map((emp) => 
        (emp._id === employeeId || emp.id === employeeId) ? updatedPerson : emp
      );
    } else {
      console.error("Server returned an error while updating");
      return employees;
    }
  } catch (error) {
    console.error("Failed to connect to backend:", error);
    return employees;
  }
};

export default updateEmployee;