import { LitElement, html } from 'lit';

export class SumaDosNumeros extends LitElement {
    static properties = { // Definición de variables
        numero1: { type: Number },
        numero2: { type: Number },
        resultado: { type: Number },
        mensajeError: { type: String } 
    };

    constructor() {//inicializa variables
        super();
        this.numero1 = 0;
        this.numero2 = 0;
        this.resultado = this.numero1 + this.numero2;
        this.mensajeError = '';
    }

    manejarCambio(e) {
        const nombrePropiedad = e.target.id; // identifica el input
        const valorTexto = e.target.value;  //captura el valor
        const valorNumerico = parseFloat(valorTexto); //convierte a numero
        
        if (valorTexto !== '' && isNaN(valorNumerico)) { 
            this.mensajeError = 'DATO NO VALIDO';
            this.resultado = 0;
            return;
        }

        this.mensajeError = '';
        this[nombrePropiedad] = valorNumerico || 0; 
        this.resultado = this.numero1 + this.numero2;
    }

    render() { 
        return html`
            <div>
                <h2>Suma de Dos Números</h2>
                
                <input 
                    id="numero1" 
                    type="text" 
                    .value="${this.numero1 === 0 ? '' : this.numero1}"
                    @input="${this.manejarCambio}" 
                    placeholder="Número 1"
                />

                <input 
                    id="numero2" 
                    type="text" 
                    .value="${this.numero2 === 0 ? '' : this.numero2}"
                    @input="${this.manejarCambio}" 
                    placeholder="Número 2"
                />

                ${this.mensajeError 
                    ? html`<p>${this.mensajeError}</p>` 
                    : html`<div>Suma: ${this.resultado}</div>`
                }
            </div>
        `;
    }
}

customElements.define('suma-dos-numeros', SumaDosNumeros);