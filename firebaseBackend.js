import { addDoc, collection, getDocs } from "firebase/firestore";
import { db } from "./firebaseApp";

export const addTopic = async (name) => {
    try {
        const colRef = collection(db, "topics")
        await addDoc(colRef, {name})
    } catch (error) {
        console.log("Hiba a témakör hozzáadásakor", error);
        
    }
}

export const readTopicsOnce = async (setTopics) =>{
    try {
        const colRef = collection(db, "topics");
        const snap = await getDocs(colRef)
        setTopics(snap.docs.map((d)=>({id: d.id, ...d.data()})))
    } catch (error) {
        console.log("Téma lekérésében hiba", error);
        return null
    }
}

export const readCardsOnce = async (topicId,setCards)=>{
    try {
        const subColRef = collection(db,"topics", topicId, "cards")
        const snap = await getDocs(subColRef)

        setCards(snap.docs.map((d) => ({id:d.id, ...d.data()})))
        
    } catch (error) {
        console.log("Egyszeri kártyabeolvasás hiba", error);
        return []
    }
}