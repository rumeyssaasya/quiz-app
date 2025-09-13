


const shuffleArray=(array)=>{
    return [...array].sort(()=> Math.random()-0.5)
}


export const fetchQuizData = async (difficulty, amount) => {
  const url = `https://opentdb.com/api.php?amount=${amount}&difficulty=${difficulty}&type=multiple`;
  const res = await fetch(url);
  const data = await res.json();

  if (!data.results) {
    console.error("API returned no results", data);
    return []; // boş array döndür
  }

  return data.results.map((dt) => ({
    ...dt,
    answers: shuffleArray([...dt.incorrect_answers, dt.correct_answer]),
  }));
};
}