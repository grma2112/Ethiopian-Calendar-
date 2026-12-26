import {getEvents,saveEvents} from "./storage.js";
export function addEvent(event){const all=getEvents();all.push(event);saveEvents(all);return all;}
export function removeEvent(id){const all=getEvents().filter(e=>e.id!==id);saveEvents(all);return all;}