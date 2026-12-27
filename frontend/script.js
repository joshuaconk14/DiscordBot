"use strict";




const docList = document.querySelector(".todo-list")



let status = "offline";


const task1 = {
    taskUUID: "9eewedcd39wd-3wedcw444333-3wecdc8hdnwm2",
    taskName: "make food",
    dueDate: "2026-12-23",
    completionStatus: true
}

const task2 = {
    taskUUID: "94jnd439wd-39hfn444333-3jdu48hdnwm2",
    taskName: "play dream league",
    dueDate: "2026-12-24",
    completionStatus: false
}

const task3 = {
    taskUUID: "9eee439wd-3eeeen444333-eeeedu48hdnwm2",
    taskName: "play soccer",
    dueDate: null,
    completionStatus: true
}

const todoList = [task1, task2, task3]

function displayTodoList() {
    const newTodoItem = document.querySelector(".todo-list-body");

    for (const todo of todoList) {
        // create row
        const newTr = document.createElement('tr')

        // create elemetns in row
        const newTd = document.createElement('th')
        const newTd2 = document.createElement('td')
        const newTd3 = document.createElement('td')
        const newTd4 = document.createElement('td')

        // set the text
        newTd.setAttribute("class", "row")

        console.log(newTd)

        newTd.textContent = todo.taskName
        newTd2.textContent = todo.dueDate

        // the completion checkbox
        const newInputCheckbox = document.createElement('input')
        newInputCheckbox.setAttribute("type", "checkbox")
        newTd3.appendChild(newInputCheckbox)
        newInputCheckbox.checked = todo.completionStatus

        // the delete button
        const newInputDelete = document.createElement('button')
        newInputDelete.setAttribute("onclick", "delete")
        newTd4.appendChild(newInputDelete)

        
        // add them to the row
        newTr.appendChild(newTd)
        newTr.appendChild(newTd2)
        newTr.appendChild(newTd3)
        newTr.appendChild(newTd4)


        // add new element to the list
        newTodoItem.appendChild(newTr);
        }
}

displayTodoList();
