
class User {
  private _age!: number;
  private notebooks : NoteBook[] = []

  constructor(
    public id: number,
    public name: string,
    public email: string,
    private password: string,
    public phone: string,
    age: number,
  ) {
    this.age = age;
  }

  displayInfo() {
    console.log({
    id: this.id,
    name: this.name,
    email: this.email,
    phone: this.phone,
    age: this.age
  });
  }

  get age(): number {
    return this._age;
  }

  set age(newAge: number) {
    if (newAge < 18 || newAge > 60) {
      throw new Error("Age must be between 18-60");
    }
    this._age = newAge;
  }

  addNotebook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
  }

}

class Note{
  constructor(
    public id: number,
    public title: string,
    public content: string,
    public userId : User
  ){
  }
  preview (){
    return `${this.content.slice(0,15)}...`
  }
}

class Admin extends User {
  constructor(
    id:number,
    name:string,
    email:string,
    password: string,
    phone: string,
    age: number,
  ){
    super(id,name,email,password,phone,age)
  }

  manageNotes(note:Note,newContent:string):void{
    note.content = newContent
  }
  
}

class NoteBook {
  private notes :Note[] = []

  public addNote(note:Note){
    if(!note){
      throw new Error("No Note To Add")
    }
    this.notes.push(note)
    // console.log(this.notes)
  }
  getNotes(): Note[] { // Test 
    return this.notes
  }

  public removeNote(noteId:number){
    let index = this.notes.findIndex((value)=> value.id === noteId)
    if(index === -1){
      throw new Error("Note Not Found To remove")
    }
    this.notes.splice(index,1)
  }

}

class Storage <T> {
  private item : T[] =[]
  addItem(item:T) :void {
    this.item.push(item)
  }
  removeItem(item:T):void{
    let index = this.item.findIndex((value)=> value ===item)
    if(index === -1){
      throw new Error("This Item Not Found To remove")
    }
    this.item.splice(index,1)
  }
  getAllItems(){
    return this.item
  }
}

let user1 = new User(123, "mohamed", "email", "bnjkiobhjui", "895656", 18);
let note1 = new Note(1,"The First Note","iam mohamed ali",user1)
let admin = new Admin(123,"mohamed","email","123","mmmmmmm",19)
let noteBook1 = new NoteBook
let noteBook2 = new NoteBook
user1.addNotebook(noteBook1)


// admin.manageNotes(note1,"Hii Iam Mohamed iam new content")
// user1.displayInfo();
// noteBook1.addNote(note1)
// noteBook1.removeNote(1)
// console.log(noteBook1.getNotes())
// console.log(note1)

// console.log(note1.preview())
// admin.age = 46


//------------------------------
// Identify Relationships 
//------------------------------

/*
Inheritance : Inheritance is a relationship where a subclass inherits accessible attributes and methods from a superclass

Composition : Composition is a strong whole-part relationship where the whole owns its parts, and the parts depend
on the whole for their lifecycle

Aggregation : Weak whole-part relationship in which one class contains or groups objects of another class, 
but the contained objects can exist independently

Association : Association is a general relationship between two classes where their objects are connected or interact 
with each other
 */

