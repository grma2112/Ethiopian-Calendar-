import {getSettings,saveSettings} from "./storage.js";
export function updateSetting(key,value){const s=getSettings();s[key]=value;saveSettings(s);return s;}