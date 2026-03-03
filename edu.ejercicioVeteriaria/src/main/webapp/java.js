/**
 * 
 */

class mascota {
	constructor(nombre, fechaNacimiento, ultimaVisita){
		this.nombre=nombre;
		this.fechaNacimiento=fechaNacimiento;
		this.ultimaVisita=ultimaVisita;
	}
}

function obtenerEdad(){
	let hoy = new Date(); //para el dia actual
	let edad= document.getElementById("fechaNacimiento").value; //Para recoger la fecha que nos dan
	let fecha = new Date(edad); 
	if(fecha>hoy){
	     alert("La fecha no `puede ser mayor a la actual");
	 } else{
		let diferencia= hoy-fecha;
		dif=new Date(dif);
		alert(dif.getFullYear()-1970); //como el inicio es 1/0/1970 se resta 1970 a la fecha obtenida
	 }
	
	
	
}