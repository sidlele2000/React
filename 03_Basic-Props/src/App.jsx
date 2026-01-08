
import './App.css'
import Book from './components/Book';

function App() {
  /* declaring the book data */
  const books=[
    {id:1, name:"Hamlet", writer: "William Shakespeare",price: 340, rating: 4.5},
    {id:2, name: "A suitable boy", writer:"Vikram Seth",price: 267, rating:4.7},
    {id:3, name: "Mahabharata", writer:"C. Rajagopalachari", price: 326, rating: 4.2},
    {id:4, name:"Ramayan", writer: "Ashok K.Banker",price: 437, rating:4.2},
    {id:5, name:"Broken Wings", writer: "Sarojini Naidu", price: 648, ratring: 4.6}
  ];
  /* function for book name*/
  const bookName=(name)=>{
     alert("BookName is",{name});
  }
  return (
    <div className='book'>
      <h1>Book Library</h1>
      <Book books={books} onBookmark={bookName} /> 
    </div>
  )
}

export default App
