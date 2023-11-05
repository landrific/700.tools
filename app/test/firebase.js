import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA-_150LD4YznOSQLGOGdPOA0jVCoZtTKw",
  authDomain: "tictactipos.firebaseapp.com",
  databaseURL: "https://tictactipos-default-rtdb.firebaseio.com",
  projectId: "tictactipos",
  storageBucket: "tictactipos.appspot.com",
  messagingSenderId: "654393156570",
  appId: "1:654393156570:web:59ea62a59724bac76756e3"
};

const firebaseApp = initializeApp(firebaseConfig);
const storage = getStorage(firebaseApp);

export { storage };