


const shuffleArray=()=>


export const fetchQuiz =async(difficulty,amount)=>{
    const url = `https://opentdb.com/api.php?amount=${amount}&difficulty=${difficulty}&type=multiple`
    const data = await (await fetch (url)).json();
    return data.results.map((dt)=>({
        ...dt,
        answers: shuffleArray([...dt.incorrect_answers, dt.correct_answer])
        
    }))
}