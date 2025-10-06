// Função para validar apenas letras e espaços
function validateLettersOnly(input, errorElement) {
    const regex = /^[A-Za-zÀ-ÿ\s]+$/;
    if (input.value && !regex.test(input.value)) {
        input.classList.remove('valid');
        input.classList.add('invalid');
        errorElement.style.display = 'block';
        return false;
    } else {
        input.classList.remove('invalid');
        input.classList.add('valid');
        errorElement.style.display = 'none';
        return true;
    }
}

// Função para validar apenas números
function validateNumbersOnly(input, errorElement) {
    const regex = /^[0-9]+$/;
    if (input.value && !regex.test(input.value.replace(/\D/g, ''))) {
        input.classList.remove('valid');
        input.classList.add('invalid');
        errorElement.style.display = 'block';
        return false;
    } else {
        input.classList.remove('invalid');
        input.classList.add('valid');
        errorElement.style.display = 'none';
        return true;
    }
}

// Função para validar e-mail
function validateEmail(input, errorElement) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (input.value && !regex.test(input.value)) {
        input.classList.remove('valid');
        input.classList.add('invalid');
        errorElement.style.display = 'block';
        return false;
    } else {
        input.classList.remove('invalid');
        input.classList.add('valid');
        errorElement.style.display = 'none';
        return true;
    }
}

// Função para validar CPF com todos os dígitos
function validateCPF(input, errorElement) {
    const cpf = input.value.replace(/\D/g, '');
    
    // Verifica se tem 11 dígitos
    if (cpf.length !== 11) {
        input.classList.remove('valid');
        input.classList.add('invalid');
        errorElement.textContent = 'CPF deve ter 11 dígitos';
        errorElement.style.display = 'block';
        return false;
    }
    
    // Verifica se não é uma sequência de números iguais
    if (/^(\d)\1+$/.test(cpf)) {
        input.classList.remove('valid');
        input.classList.add('invalid');
        errorElement.textContent = 'CPF inválido';
        errorElement.style.display = 'block';
        return false;
    }
    
    // Validação dos dígitos verificadores
    let sum = 0;
    let remainder;
    
    // Primeiro dígito verificador
    for (let i = 1; i <= 9; i++) {
        sum += parseInt(cpf.substring(i - 1, i)) * (11 - i);
    }
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cpf.substring(9, 10))) {
        input.classList.remove('valid');
        input.classList.add('invalid');
        errorElement.textContent = 'CPF inválido';
        errorElement.style.display = 'block';
        return false;
    }
    
    // Segundo dígito verificador
    sum = 0;
    for (let i = 1; i <= 10; i++) {
        sum += parseInt(cpf.substring(i - 1, i)) * (12 - i);
    }
    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cpf.substring(10, 11))) {
        input.classList.remove('valid');
        input.classList.add('invalid');
        errorElement.textContent = 'CPF inválido';
        errorElement.style.display = 'block';
        return false;
    }
    
    input.classList.remove('invalid');
    input.classList.add('valid');
    errorElement.style.display = 'none';
    return true;
}

// Função para validar telefone com todos os dígitos
function validatePhone(input, errorElement) {
    const phone = input.value.replace(/\D/g, '');
    
    // Verifica se tem 10 ou 11 dígitos (com DDD)
    if (phone.length < 10 || phone.length > 11) {
        input.classList.remove('valid');
        input.classList.add('invalid');
        errorElement.textContent = 'Telefone deve ter 10 ou 11 dígitos (com DDD)';
        errorElement.style.display = 'block';
        return false;
    }
    
    // Verifica se o DDD é válido (11 a 99)
    const ddd = parseInt(phone.substring(0, 2));
    if (ddd < 11 || ddd > 99) {
        input.classList.remove('valid');
        input.classList.add('invalid');
        errorElement.textContent = 'DDD inválido';
        errorElement.style.display = 'block';
        return false;
    }
    
    input.classList.remove('invalid');
    input.classList.add('valid');
    errorElement.style.display = 'none';
    return true;
}

// Função para validar CEP
function validateCEP(input, errorElement) {
    const regex = /^[0-9]+$/;
    if (input.value && !regex.test(input.value.replace(/\D/g, ''))) {
        input.classList.remove('valid');
        input.classList.add('invalid');
        errorElement.style.display = 'block';
        return false;
    } else {
        input.classList.remove('invalid');
        input.classList.add('valid');
        errorElement.style.display = 'none';
        return true;
    }
}

// Função para formatar CPF
function formatCPF(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length > 11) value = value.substring(0, 11);
    
    if (value.length > 9) {
        value = value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    } else if (value.length > 6) {
        value = value.replace(/(\d{3})(\d{3})(\d{1,3})/, '$1.$2.$3');
    } else if (value.length > 3) {
        value = value.replace(/(\d{3})(\d{1,3})/, '$1.$2');
    }
    
    input.value = value;
}

// Função para formatar telefone
function formatPhone(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length > 11) value = value.substring(0, 11);
    
    if (value.length > 10) {
        value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (value.length > 6) {
        value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
    } else if (value.length > 2) {
        value = value.replace(/(\d{2})(\d{0,5})/, '($1) $2');
    } else if (value.length > 0) {
        value = value.replace(/(\d{0,2})/, '($1');
    }
    
    input.value = value;
}

// Função para formatar CEP
function formatCEP(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length > 8) value = value.substring(0, 8);
    
    if (value.length > 5) {
        value = value.replace(/(\d{5})(\d{1,3})/, '$1-$2');
    }
    
    input.value = value;
}

// Event listeners para validação em tempo real
document.addEventListener('DOMContentLoaded', function() {
    // Nome
    document.getElementById('name').addEventListener('input', function() {
        validateLettersOnly(this, document.getElementById('name-error'));
    });

    // E-mail
    document.getElementById('email').addEventListener('input', function() {
        validateEmail(this, document.getElementById('email-error'));
    });

    // Telefone
    document.getElementById('phone').addEventListener('input', function() {
        formatPhone(this);
        validatePhone(this, document.getElementById('phone-error'));
    });

    // CPF
    document.getElementById('cpf').addEventListener('input', function() {
        formatCPF(this);
        validateCPF(this, document.getElementById('cpf-error'));
    });

    // CEP
    document.getElementById('cep').addEventListener('input', function() {
        formatCEP(this);
        validateCEP(this, document.getElementById('cep-error'));
    });

    // Número
    document.getElementById('number').addEventListener('input', function() {
        validateNumbersOnly(this, document.getElementById('number-error'));
    });

    // Cidade
    document.getElementById('city').addEventListener('input', function() {
        validateLettersOnly(this, document.getElementById('city-error'));
    });

    // Validação do formulário ao enviar
    document.getElementById('registrationForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validar todos os campos
        const isNameValid = validateLettersOnly(document.getElementById('name'), document.getElementById('name-error'));
        const isEmailValid = validateEmail(document.getElementById('email'), document.getElementById('email-error'));
        const isPhoneValid = validatePhone(document.getElementById('phone'), document.getElementById('phone-error'));
        const isCpfValid = validateCPF(document.getElementById('cpf'), document.getElementById('cpf-error'));
        const isCepValid = validateCEP(document.getElementById('cep'), document.getElementById('cep-error'));
        const isNumberValid = validateNumbersOnly(document.getElementById('number'), document.getElementById('number-error'));
        const isCityValid = validateLettersOnly(document.getElementById('city'), document.getElementById('city-error'));
        
        // Verificar se todos os campos obrigatórios estão preenchidos e válidos
        if (isNameValid && isEmailValid && isPhoneValid && isCpfValid && isCepValid && isNumberValid && isCityValid) {
            alert('Formulário enviado com sucesso!\n\nDados validados:\n- CPF com 11 dígitos válidos\n- Telefone com DDD válido');
            // Aqui normalmente enviaríamos os dados para um servidor
        } else {
            alert('Por favor, corrija os erros no formulário antes de enviar.\n\nVerifique especialmente:\n- CPF deve ter 11 dígitos válidos\n- Telefone deve ter DDD válido (10 ou 11 dígitos)');
        }
    });

    // Validação inicial dos campos preenchidos
    document.querySelectorAll('input').forEach(input => {
        if (input.value) {
            input.dispatchEvent(new Event('input'));
        }
    });
});