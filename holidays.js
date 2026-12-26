export async function loadHolidays(){
  const response=await fetch("./holidays.json");
  if(!response.ok) throw new Error("Could not load holiday data");
  const payload=await response.json();
  if(!Array.isArray(payload.observances)) throw new Error("Holiday data has an invalid format");
  return payload;
}
