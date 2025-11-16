import React from 'react'

export interface ITask {
    taskName: string, 
    solving: React.JSX.Element
}

export interface ITasks {
    tasks: ITask[]
    curTask: string
    setTask: Function
}