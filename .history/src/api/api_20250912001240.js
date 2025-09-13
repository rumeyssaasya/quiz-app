


const shuffleArray=(array)=>{
    return [...array].sort(()=> Math.random()-0.5)
}


export const fetchQuizData =async(difficulty, amount ) => {
    const diff = difficulty.toLowerCase(); // "Medium" -> "medium"
    const url = `https://opentdb.com/api.php?amount=${amount}&difficulty=${difficulty}&type=multiple`
    const data = await (await fetch(url)).json();
    if (!data.results || data.results.length === 0) {
    console.warn("No results or rate limited", data);
    return [];
}
    return data.results.map((dt)=>({
        ...dt,
        answers: shuffleArray([...dt.incorrect_answers, dt.correct_answer]),
        
    }))
}