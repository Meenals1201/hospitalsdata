const hospital = {
        "hospital name":"Trillium Health Partners",
        "location":"mississauga",
        "total patients in the emergency depatment":"176",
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