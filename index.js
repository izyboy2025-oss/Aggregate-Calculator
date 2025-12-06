document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('calculate');
  const resultDiv = document.getElementById('result');

  button.addEventListener('click', () => {
    // Core subjects
    const coreGrades = [
      document.getElementById('core-english').value,
      document.getElementById('core-maths').value,
      document.getElementById('core-social').value,
      document.getElementById('core-science').value
    ];

    // Elective subjects
    const electiveGrades = [
      document.getElementById('elective1').value,
      document.getElementById('elective2').value,
      document.getElementById('elective3').value,
      document.getElementById('elective4').value
    ];

    // Extract points (A1=1, B2=2, ...)
    const corePoints = coreGrades.map(g => parseInt(g.charAt(1)));
    const electivePoints = electiveGrades.map(g => parseInt(g.charAt(1)));

    // Sum best 3 from each
    corePoints.sort((a, b) => a - b);
    electivePoints.sort((a, b) => a - b);

    const coreAgg = corePoints.slice(0, 3).reduce((a, b) => a + b, 0);
    const electiveAgg = electivePoints.slice(0, 3).reduce((a, b) => a + b, 0);
    const totalAgg = coreAgg + electiveAgg;

    // Display
    resultDiv.innerHTML = `
      <p>Core Aggregate (best 3): <strong>${coreAgg}</strong></p>
      <p>Elective Aggregate (best 3): <strong>${electiveAgg}</strong></p>
      <p>Total Aggregate: <style="color:red"><strong>${totalAgg}</strong></style</p>
    `;
  });
});