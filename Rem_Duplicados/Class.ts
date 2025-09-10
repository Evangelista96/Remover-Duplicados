//Class ArraySimples
class ArraySimples<T> {
    private elementos: T[];

    constructor(elementos: T[]) {
        this.elementos = elementos;
    }

    // Verificar a existentencia do Array
    private inclui(array: T[], valor: T): boolean {
        for (const elemento of array) {
            if (elemento === valor) {
                return true;
            }
        }
        return false;
    }

    public removeDuplicados(): T[] {
        const elementosUnicos: T[] = [];
        
        for (const valor of this.elementos) {
            if (!this.inclui(elementosUnicos, valor)) {
                elementosUnicos.push(valor);
            }
        }

        return elementosUnicos;
    }
}

// Testando
console.log("=== RESULTADOS OBTIDOS ===");

//Testando os numeros
const numeros = new ArraySimples<number>([1, 2, 2, 3, 4, 4, 5]);
console.log("Números - Esperado: [1, 2, 3, 4, 5]");
console.log("Obtido:", numeros.removeDuplicados());
console.log("-----------------------------------");

//Testando numeros iguais
const E_iguais = new ArraySimples<number>([7, 7, 7, 7]);
console.log("Todos iguais - Esperado: [7]");
console.log("Obtido:", E_iguais.removeDuplicados());
console.log("------------------------------------");

//Testando Array Vazio
const Avazio = new ArraySimples<string>([]);
console.log("Array vazio - Esperado: []");
console.log("Obtido:", Avazio.removeDuplicados());
console.log("----------------------------------");

// Testando Strings = frutas
const frutas = new ArraySimples<string>(["maçã", "banana", "maçã", "laranja"]);
console.log("Frutas - Esperado: ['maçã', 'banana', 'laranja']");
console.log("Obtido:", frutas.removeDuplicados());
console.log("----------------------------------");

//Testando Strings = letras
const letras = new ArraySimples<string>(["a", "b", "a", "c", "b"]);
console.log("Letras - Esperado: ['a', 'b', 'c']");
console.log("Obtido:", letras.removeDuplicados());
console.log("----------------------------------");

//Testando os mistos
const misto = new ArraySimples<any>([1, "1", 2, "2", 1, "1"]);
console.log("Misto - Esperado: [1, '1', 2, '2']");
console.log("Obtido:", misto.removeDuplicados());