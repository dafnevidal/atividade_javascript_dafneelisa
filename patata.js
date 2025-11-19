function atividade1() {
    let metros = prompt('Metros:   ')
    let resultado = metros * 100
    alert(metros + ' metros é equivalente a ' + resultado + ' centímetros.')
}

function atividade2() {
    let lado = prompt('Valor:')
    let area = lado * lado
    let dobro = area * 2

    alert('A área do quadrado é igual a:  ' + area + '\n'
         + 'e seu dobro é:  ' + dobro)
}

function atividade3() {
    let valorHora = prompt('Quanto você ganha por hora?: R$ ')
    let horasTrabalhadas = prompt('Números de horas trabalhadas no mês:  ')
    let salario = (valorHora * horasTrabalhadas) * 30 

    alert('O salário no referido mês é:  ' + salario)
}

function atividade4() {
    let farenheit = prompt('Informe a temperatura em Farenheit:')
    let celsius = (5 * (farenheit - 32) / 9)

    alert('A temperatura em graus Celsius é: ' + celsius)
} 

function atividade5() {
    let v1 = prompt('Valor 1:  ')
    let v2 = prompt('Valor 2:  ')
    let v3 = prompt('Valor 3:  ')

    let result1 = (v1 * 2 + (v2 / 2))
    let result2 = (v1 * 3 + v3)
    let result3 = (v3 * v3 * v3)

    alert('Dobro do primeiro com metade do segundo:  ' + result1 + '\n'
        + 'Soma do triplo do primeiro com o terceiro:   ' + result2 + '\n'
        + 'Terceiro elevado ao cubo:   ' + result3)
}

function atividade6() {
    let altura = prompt('Informe sua altura:  ')
    let pesoIdeal = (72.7 * altura) - 58

    alert('O seu peso ideal é:  ' + pesoIdeal)
}

function atividade7() {
    let celsius = prompt('Informe a temperatura em Celsius:  ')
    let farenheit = (celsius * 9/5) + 32

    alert('A temperatura em Farenheit é: ' + farenheit)
}

function atividade8() {
    let raio = prompt('Informe o raio do círculo:')
    let area = (raio * raio) * 3.14

    alert('O valor da área é: ' + area)
}

function atividade9() {
    let n1 = prompt('Informe a nota 1:  ')
    let n2 = prompt('Informe a nota 2:  ')
    let n3 = prompt('Informe a nota 3:  ')
    let n4 = prompt('Informe a nota 4:  ')
    let media = (parseFloat(n1) + parseFloat(n2) + parseFloat(n3) + parseFloat(n4)) / 4

    alert('A média é: ' + media)
}

function atividade10() {
    let n1 = parseFloat(prompt('Informe o primeiro número: '))
    let n2 = parseFloat(prompt('Informe o segundo número: '))
    let soma = n1 + n2
    alert('O resultado é: ' + soma)
    console.log(soma)
}