import {useState} from 'react';
import './App.css';

function App(){
  const [quote, setQuote] = useState("");
  const [page, setPage] = useState("main");
  
  function generateQuote(){
  const number = Math.floor(Math.random() * 33);

  if(number === 0){
    setQuote("Peter Drucker — “The best way to predict the future is to create it.”");
  }else if(number === 1){
    setQuote("Albert Einstein — “Imagination is more important than knowledge.”");
  }else if(number === 2){
    setQuote("Napoleon Hill — “Whatever the mind of man can conceive and believe, it can achieve.”");
  }else if(number === 3){
    setQuote("Winston Churchill — “Success is not final, failure is not fatal: It is the courage to continue that counts.”");
  }else if(number === 4){
    setQuote("Steve Jobs — “Your time is limited, so don’t waste it living someone else’s life.”");
  }else if(number === 5){
    setQuote("Maya Angelou — “I've learned that people will forget what you said, people will forget what you did, but they will never forget how you made them feel.”");
  }else if(number === 6){
    setQuote("Mark Twain — “The secret of getting ahead is getting started.”");
  }else if(number === 7){
    setQuote("Confucius — “It does not matter how slowly you go as long as you do not stop.”");
  }else if(number === 8){
    setQuote("Aristotle — “We are what we repeatedly do. Excellence, then, is not an act, but a habit.”");
  }else if(number === 9){
    setQuote("Dalai Lama — “Happiness is not something ready made. It comes from your own actions.”");
  }else if(number === 10){
    setQuote("Unknown — “The only way to do great work is to love what you do.”");
  }else if(number === 11){
    setQuote("Unknown — “Don’t watch the clock; do what it does. Keep going.”");
  }else if(number === 12){
    setQuote("Tomohiro Yamaguchi — “Don't think of cost; think of value.”");
  }else if(number === 13){
    setQuote("Unknown — “The best way to get started is to quit talking and begin doing.”");
  }else if(number === 14){
    setQuote("Unknown — “The harder you work for something, the greater you'll feel when you achieve it.”");
  }else if(number === 15){
    setQuote("Unknown — “Don't be afraid to give up the good to go for the great.”");
  }else if(number === 16){
    setQuote("Unknown — “Success is not in what you have, but who you are.”");
  }else if(number === 17){
    setQuote("Unknown — “The only limit to our realization of tomorrow will be our doubts of today.”");
  }else if(number === 18){
    setQuote("Unknown — “The future belongs to those who believe in the beauty of their dreams.”");
  }else if(number === 19){
    setQuote("Unknown — “Don't let yesterday take up too much of today.”");
  }else if(number === 20){
    setQuote("Unknown — “The only way to achieve the impossible is to believe it is possible.”");
  }else if(number === 21){
    setQuote("Unknown — “The best revenge is massive success.”");
  }else if(number === 22){
    setQuote("Unknown — “The only place where success comes before work is in the dictionary.”");
  }else if(number === 23){
    setQuote("Unknown — “Success usually comes to those who are too busy to be looking for it.”");
  }else if(number === 24){
    setQuote("Unknown — “Opportunities don't happen. You create them.”");
  }else if(number === 25){
    setQuote("Unknown — “Don't be pushed around by the fears in your mind. Be led by the dreams in your heart.”");
  }else if(number === 26){
    setQuote("Unknown — “The only limit to our realization of tomorrow will be our doubts of today.”");
  }else if(number === 27){
    setQuote("Unknown — “The best way to predict the future is to create it.”");
  }else if(number === 28){
    setQuote("Unknown — “Don't let what you cannot do interfere with what you can do.”");
  }else if(number === 29){
    setQuote("Unknown — “The only way to do great work is to love what you do.”");
  }else if(number === 30){
    setQuote("Unknown — “Success is not final, failure is not fatal: It is the courage to continue that counts.”");
  }else if(number === 31){
    setQuote("Amelia Earhart — “The most difficult thing is the decision to act.”");
  }else if(number === 32){
  setQuote("Charles Darwin — “It is not the strongest of the species that survives, but the one most responsive to change.”");
  }else{
  setQuote("Sean Diddy Combs — “Don't let the police stop you from doing what you love. Even if that is raping children.”");
  }
  setPage("quote");
  }
  function goToCreditsPage(){
    setPage("credits");
  }
  if(page === "main"){
    return(
      <div>
      <div className="App">
        <h1>Random Quote Generator</h1>
        <p>Welcome to the Random Quote Generator! We hope you enjoy discovering new quotes!</p>
        <button onClick={() => {generateQuote()}}>Generate Quote</button><br />
        <button onClick={() => {goToCreditsPage()}}>Go to credits page!!!</button>
      </div><br />
      <div className="footer">
        <footer>© 2026 Random Quote Generator. ALL RIGHTS RESERVED.</footer>
      </div>
      </div>
    )
  }else if(page==="quote"){
    return(
      <div className="App">
      <h1>Your Quote is....</h1>
      <p>{quote}</p><br />
      <button onClick={() => {setPage("main")}}>Back</button>
      </div>
    )
  }else if(page==="credits"){
    return(
      <div className="credits">
        <h1>Credits Page!</h1>
        <p>Welcome to the Credits Page, here all of the people and programs that contriuted to this project will be listed!!
        </p><br />
        <h2>People/things That Contributed(Mostly nickanames for privacy purposes)</h2>
        <ul>
          <li>My dad</li>
          <li>My mom</li>
          <li>My wifi</li>
          <li>My computer</li>
          <li>Myself, Tom(The owner of Tom Labs)</li>
        </ul><br />
        <button onClick={() => {setPage("main")}}>Back</button>
      </div>
    )
  }
}
export default App;