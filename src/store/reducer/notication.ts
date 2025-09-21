import type { Action } from "../../interface/interface"
const initalState ={noca:""}
export const ReducerNotication = (state=initalState,action:Action)=>{
    switch(action.type){
        case "nocaADD":
            return {noca:"Add to cart successfully"}
        case "nocaDELETE":
            return {noca: "Delete cart successfully"}
        default:
            return state
            
    }
}