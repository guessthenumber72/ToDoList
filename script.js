Tasks = [];

function AddValue() {
    let value = document.getElementById("Input").value;
    Length = Tasks.length
    if (value !== "") {
        if (Length < 10) {
            let Value = document.createElement('li');
            Value.innerText = value;
            Tasks.push(value);
            document.getElementById("Container").appendChild(Value)
        }
        else {
            stop
        }
    }

}