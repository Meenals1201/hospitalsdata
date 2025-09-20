console.log("This should be working");

//The structure perceived for patients' record in the hospital

const hospital = {
        "hospital name":"Trillium Health Partners",
        "location":"mississauga",
        "total patients in the emergency department":"176",
        "patients":[
            {
                "patient id":"pt100",
                "name":"Catherine Elliot",
                "date of birth":"1960-10-12",
                "symptoms":[
                    "frequent urination",
                    "increased thirst",
                    "fatigue",
                    "weight loss"]
            },
            {   "patient id":"pt120",
                "name":"Lawrence Fairholm",
                "date of birth":"1990-1-14",
                "symptoms":[
                    "burry vision",
                    "increased thirst",
                    "infections"]
            },
            {   "patient id":"pt130",
                "name":"John McGrath",
                "date of birth":"1970-3-15",
                "symptoms":[
                    "rectal pain",
                    "fatigue",
                    "fever",
                    "chills"]

            }
        ]
        
}

console.log(hospital.patients.length);
console.log(hospital.patients[0]);
console.log(hospital.patients[0].symptoms);

let newH1 = document.createElement("h1")
newH1.textContent = "Trillium Health Partners"
document.body.appendChild(newH1)

function createNewElement(element, content){
    let newElement = document.createElement(element)
    newElement.textContent = content
    document.body.appendChild(newElement)
}


function symptomList(symptomsArray){
    let newSul = document.createElement("ul")

    for(let i=0; i<symptomsArray.length; i++){
       let newSli = document.createElement("li")
       newSul.appendChild(newSli)
       newSli.textContent = symptomsArray[i]
       document.body.appendChild(newSul)

    }
    return newSul
}


createNewElement("p","Hostpital's location: Mississauga");
createNewElement("p","Total patients in the emergency department: 176");


createNewElement("h2","pt100, Catherine Elliot");
createNewElement("h2","Date of birth: 1960-10-12");
let symptomsList1 = symptomList(hospital.patients[0].symptoms)

createNewElement("h2","pt200, Lawrence Fairholm");
createNewElement("h2","Date of birth: 1990-1-14");
let symptomsList2 = symptomList(hospital.patients[1].symptoms)

createNewElement("h2","pt300, John McGrath");
createNewElement("h2","Date of birth: 1970-3-15");
let symptomsList3 = symptomList(hospital.patients[2].symptoms)


// function createList(contentArray){
//     let newUl = document.createElement("ul")

//     for(let i=0; i<contentArray.length; i++){
//         let newLi = document.createElement("li")
//         newLi.textContent = contentArray[i].name
//         newUl.appendChild(newLi)

//             let symptomsUl = document.createElement("ul")
//             for(let j=0; j<contentArray[i].symptoms.length; j++){
//                 let symptomsLi = document.createElement("li")
//                 symptomsLi.textContent = contentArray[i].symptoms[j]
//                 symptomsUl.appendChild(symptomsLi)
                   
//         }
//         newUl.appendChild(symptomsUl)
//     }
//     return newUl
// }

// let listBe = createList(hospital.patients)
// document.body.appendChild(listBe)


