const diseases = [
  {
    name: "Black Rot",
    solution: "Hot water 50°C for 30 min. Streptomycin 100 ppm (per kg seed). Foliar spray: Copper hydroxide 0.25% (~250 g per 100 L water) applied every 7–10 days per hectare. Remove infected plants; rotate crops."
  },
  {
    name: "Downy Mildew",
    solution: "Spray Mancozeb 0.25% (~250 g per 100 L water) per hectare every 6–8 days when conditions favor disease. For severe cases, use Metalaxyl + Mancozeb 0.2% (~200 g per 100 L water) per hectare. Avoid overhead irrigation."
  },
  {
    name: "Bacterial Spot",
    solution: "Spray copper compounds (copper hydroxide/copper sulfate) 0.25–0.3% (~250–300 g per 100 L water) per hectare every 7–10 days. Avoid excessive nitrogen fertilization; remove infected leaves."
  }
];

function findDiseaseByName(diseaseName) {
  return diseases.find(d => d.name.toLowerCase() === diseaseName.toLowerCase()) || null;
}

export { diseases, findDiseaseByName };
