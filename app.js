function analyze() {
  const resumeText = document.getElementById("resume").value.toLowerCase();
  const jobText = document.getElementById("job").value.toLowerCase();

  if (!resumeText || !jobText) {
    alert("Please fill both fields");
    return;
  }

  const resumeWords = resumeText.split(/\W+/);
  const jobWords = jobText.split(/\W+/);

  const uniqueJobWords = [...new Set(jobWords)].filter(word => word.length > 4);

  let matchCount = 0;
  let missingSkills = [];

  uniqueJobWords.forEach(word => {
    if (resumeWords.includes(word)) {
      matchCount++;
    } else {
      missingSkills.push(word);
    }
  });

  const matchPercentage = ((matchCount / uniqueJobWords.length) * 100).toFixed(2);

  document.getElementById("result").innerHTML = `
    <h3>Match Score: ${matchPercentage}%</h3>
    <p><strong>Missing Keywords:</strong> ${missingSkills.slice(0,10).join(", ")}</p>
  `;
}
