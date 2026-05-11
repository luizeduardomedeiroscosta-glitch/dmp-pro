// Configurador Interativo de Móveis
class FurnitureConfigurator {
  constructor() {
    this.currentType = 'armario';
    this.currentMaterial = 'mdf-fosco';
    this.currentColor = 'branco';
    this.dimensions = {
      width: 120,
      height: 180,
      depth: 45
    };
    this.accessories = {
      drawers: true,
      doors: true,
      shelves: false
    };
    this.rotation = 0;
    this.zoom = 1;

    this.init();
  }

  init() {
    this.bindEvents();
    this.updatePreview();
    this.updateSummary();
  }

  bindEvents() {
    // Tipo de móvel
    document.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('active'));
        e.target.closest('.option-btn').classList.add('active');
        this.currentType = e.target.closest('.option-btn').dataset.type;
        this.updatePreview();
        this.updateSummary();
      });
    });

    // Material
    document.getElementById('materialSelect').addEventListener('change', (e) => {
      this.currentMaterial = e.target.value;
      this.updatePreview();
      this.updateSummary();
    });

    // Cores
    document.querySelectorAll('.color-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        this.currentColor = e.target.dataset.color;
        this.updatePreview();
      });
    });

    // Dimensões
    document.getElementById('widthRange').addEventListener('input', (e) => {
      this.dimensions.width = parseInt(e.target.value);
      document.getElementById('widthValue').textContent = this.dimensions.width + 'cm';
      this.updatePreview();
      this.updateSummary();
    });

    document.getElementById('heightRange').addEventListener('input', (e) => {
      this.dimensions.height = parseInt(e.target.value);
      document.getElementById('heightValue').textContent = this.dimensions.height + 'cm';
      this.updatePreview();
      this.updateSummary();
    });

    document.getElementById('depthRange').addEventListener('input', (e) => {
      this.dimensions.depth = parseInt(e.target.value);
      document.getElementById('depthValue').textContent = this.dimensions.depth + 'cm';
      this.updatePreview();
      this.updateSummary();
    });

    // Acessórios
    document.getElementById('hasDrawers').addEventListener('change', (e) => {
      this.accessories.drawers = e.target.checked;
      this.updatePreview();
    });

    document.getElementById('hasDoors').addEventListener('change', (e) => {
      this.accessories.doors = e.target.checked;
      this.updatePreview();
    });

    document.getElementById('hasShelves').addEventListener('change', (e) => {
      this.accessories.shelves = e.target.checked;
      this.updatePreview();
    });

    // Controles de visualização
    document.getElementById('rotateLeft').addEventListener('click', () => {
      this.rotation -= 15;
      this.updatePreview();
    });

    document.getElementById('rotateRight').addEventListener('click', () => {
      this.rotation += 15;
      this.updatePreview();
    });

    document.getElementById('zoomIn').addEventListener('click', () => {
      this.zoom = Math.min(2, this.zoom + 0.1);
      this.updatePreview();
    });

    document.getElementById('zoomOut').addEventListener('click', () => {
      this.zoom = Math.max(0.5, this.zoom - 0.1);
      this.updatePreview();
    });

    // Ações
    document.getElementById('saveProject').addEventListener('click', () => {
      this.saveProject();
    });

    document.getElementById('sendWhatsapp').addEventListener('click', () => {
      this.sendToWhatsapp();
    });
  }

  updatePreview() {
    const furnitureBase = document.querySelector('.furniture-base');

    // Aplicar rotação e zoom
    furnitureBase.style.transform = `rotateY(${this.rotation}deg) rotateX(5deg) scale(${this.zoom})`;

    // Atualizar cores baseado no material e cor selecionados
    const colorMap = {
      'branco': '#f8f8f8',
      'carvalho': '#d4a574',
      'wenge': '#3d2817',
      'cinza': '#808080',
      'preto': '#1a1a1a'
    };

    const materialColors = {
      'mdf-fosco': colorMap[this.currentColor],
      'melamina': this.adjustColor(colorMap[this.currentColor], 0.9),
      'texturizado': this.adjustColor(colorMap[this.currentColor], 0.8),
      'ultra-premium': this.adjustColor(colorMap[this.currentColor], 1.1)
    };

    // Atualizar cores dos elementos
    document.querySelectorAll('.shelf').forEach(shelf => {
      shelf.style.background = materialColors[this.currentMaterial];
    });

    document.querySelectorAll('.door').forEach(door => {
      door.style.background = materialColors[this.currentMaterial];
      door.style.display = this.accessories.doors ? 'block' : 'none';
    });

    // Atualizar dimensões visuais (simplificado)
    const scale = Math.min(200 / this.dimensions.width, 300 / this.dimensions.height);
    furnitureBase.style.width = (this.dimensions.width * scale) + 'px';
    furnitureBase.style.height = (this.dimensions.height * scale) + 'px';
  }

  adjustColor(color, factor) {
    // Função simples para ajustar brilho da cor
    const hex = color.replace('#', '');
    const r = Math.min(255, Math.floor(parseInt(hex.substr(0, 2), 16) * factor));
    const g = Math.min(255, Math.floor(parseInt(hex.substr(2, 2), 16) * factor));
    const b = Math.min(255, Math.floor(parseInt(hex.substr(4, 2), 16) * factor));
    return `rgb(${r}, ${g}, ${b})`;
  }

  updateSummary() {
    const typeNames = {
      'armario': 'Armário',
      'estante': 'Estante',
      'mesa': 'Mesa',
      'painel': 'Painel TV'
    };

    const materialNames = {
      'mdf-fosco': 'MDF Fosco',
      'melamina': 'Melamina',
      'texturizado': 'Texturizado',
      'ultra-premium': 'Ultra Premium'
    };

    // Calcular estimativa
    const area = (this.dimensions.width * this.dimensions.height * 2 +
                 this.dimensions.width * this.dimensions.depth * 2 +
                 this.dimensions.height * this.dimensions.depth * 2) / 10000;

    const materialPrices = {
      'mdf-fosco': 180,
      'melamina': 205,
      'texturizado': 240,
      'ultra-premium': 320
    };

    const sheets = Math.max(1, Math.ceil(area / 2.88));
    const price = sheets * materialPrices[this.currentMaterial];

    // Atualizar elementos
    document.getElementById('summaryType').textContent = typeNames[this.currentType];
    document.getElementById('summaryMaterial').textContent = materialNames[this.currentMaterial];
    document.getElementById('summaryDimensions').textContent =
      `${this.dimensions.width}x${this.dimensions.height}x${this.dimensions.depth}cm`;
    document.getElementById('summarySheets').textContent = `${sheets} chapa(s)`;
    document.getElementById('summaryPrice').textContent = this.formatCurrency(price);
  }

  formatCurrency(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  saveProject() {
    const project = {
      type: this.currentType,
      material: this.currentMaterial,
      color: this.currentColor,
      dimensions: this.dimensions,
      accessories: this.accessories,
      timestamp: new Date().toISOString()
    };

    // Salvar no localStorage (simulação)
    const projects = JSON.parse(localStorage.getItem('dmpProjects') || '[]');
    projects.push(project);
    localStorage.setItem('dmpProjects', JSON.stringify(projects));

    alert('Projeto salvo com sucesso! Você pode continuar editando ou enviar pelo WhatsApp.');
  }

  sendToWhatsapp() {
    const typeNames = {
      'armario': 'Armário',
      'estante': 'Estante',
      'mesa': 'Mesa',
      'painel': 'Painel TV'
    };

    const materialNames = {
      'mdf-fosco': 'MDF Fosco',
      'melamina': 'Melamina',
      'texturizado': 'Texturizado',
      'ultra-premium': 'Ultra Premium'
    };

    const colorNames = {
      'branco': 'Branco',
      'carvalho': 'Carvalho',
      'wenge': 'Wenge',
      'cinza': 'Cinza',
      'preto': 'Preto'
    };

    const message = encodeURIComponent(
      `Olá DMP PRO! Gostaria de um orçamento personalizado:\n\n` +
      `🏠 Tipo: ${typeNames[this.currentType]}\n` +
      `📐 Dimensões: ${this.dimensions.width}x${this.dimensions.height}x${this.dimensions.depth}cm\n` +
      `🎨 Material: ${materialNames[this.currentMaterial]}\n` +
      `🖌️ Cor: ${colorNames[this.currentColor]}\n` +
      `🔧 Acessórios: ${this.accessories.drawers ? 'Gavetas, ' : ''}${this.accessories.doors ? 'Portas, ' : ''}${this.accessories.shelves ? 'Prateleiras' : ''}\n\n` +
      `Por favor, confirme se estas especificações estão corretas e me envie o orçamento final.`
    );

    const whatsappUrl = `https://wa.me/5588921863394?text=${message}`;
    window.open(whatsappUrl, '_blank');
  }
}

// Funções de compatibilidade com código antigo
function initAiGenerator() {
  const aiPrompt = document.getElementById('aiPrompt');
  const generateImage = document.getElementById('generateImage');
  const useExample = document.getElementById('useExample');
  const clearChat = document.getElementById('clearChat');
  const generateResponse = document.getElementById('generateResponse');
  const aiCards = document.getElementById('aiCards');
  const aiChatWindow = document.getElementById('aiChatWindow');

  if (!aiPrompt || !generateImage || !useExample || !clearChat || !generateResponse || !aiCards || !aiChatWindow) {
    return;
  }

  const examples = [
    'Armário para quarto inteiro com portas de correr, prateleiras internas e nichos para sapatos.',
    'Estante para sala com espaço para TV, nichos decorativos e acabamento em carvalho.',
    'Painel de TV moderno preto fosco com nichos embutidos e iluminação indireta.',
    'Guarda-roupa planejado com portas de correr, gavetas internas e iluminação LED.',
    'Bancada de escritório com nichos organizadores e acabamento premium em MDF branco.'
  ];

  useExample.addEventListener('click', () => {
    aiPrompt.value = examples[Math.floor(Math.random() * examples.length)];
    aiPrompt.focus();
  });

  clearChat.addEventListener('click', () => {
    aiChatWindow.innerHTML = '';
    insertChatMessage('assistant', 'Olá! Descreva seu projeto ou faça uma pergunta, e eu ajudarei a transformar sua ideia em um layout de móvel profissional.');
  });

  generateResponse.addEventListener('click', () => {
    const prompt = aiPrompt.value.trim();
    if (!prompt) {
      alert('Por favor, descreva seu projeto ou pergunta para receber uma resposta profissional.');
      return;
    }

    insertChatMessage('user', prompt);
    aiPrompt.value = ''; // Limpar input

    // Mostrar indicador de digitação
    insertChatMessage('assistant', '', true);

    // Chamar API do ChatGPT
    const typingMessage = insertChatMessage('assistant', '', true);
    callChatGPTAPI(prompt).then(response => {
      // Remover indicador de digitação
      aiChatWindow.removeChild(typingMessage);
      insertChatMessage('assistant', response);
    }).catch(error => {
      console.error('Erro na API:', error);
      aiChatWindow.removeChild(typingMessage);
      insertChatMessage('assistant', 'Desculpe, houve um erro ao processar sua solicitação. Tente novamente.');
    });
  });

  async function callChatGPTAPI(prompt) {
    // IMPORTANTE: Substitua 'SUA_CHAVE_API_AQUI' pela sua chave da OpenAI
    // Obtenha uma chave em: https://platform.openai.com/account/api-keys
    const apiKey = 'SUA_CHAVE_API_AQUI'; // ⚠️ NÃO COMPARTILHE ESTA CHAVE!
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'Você é um assistente especializado em móveis planejados da DMP PRO. Forneça recomendações técnicas detalhadas sobre materiais (MDF, melamina, texturizado, ultra premium), acabamentos, estilos (moderno, clássico, industrial), dimensões, acessórios (gavetas, portas, iluminação) e cálculos aproximados de chapas. Sempre sugira orçamentos realistas, valide medidas e ofereça opções personalizadas. Responda de forma profissional, clara e em português brasileiro. Inclua sempre uma estimativa de custo baseada em materiais premium.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      throw new Error('Erro na resposta da API');
    }

    const data = await response.json();
    return data.choices[0].message.content.trim();
  }

  async function generateImageWithDALL(prompt) {
    // IMPORTANTE: Substitua 'SUA_CHAVE_API_AQUI' pela sua chave da OpenAI
    // Obtenha uma chave em: https://platform.openai.com/account/api-keys
    const apiKey = 'SUA_CHAVE_API_AQUI'; // ⚠️ NÃO COMPARTILHE ESTA CHAVE!

    const enhancedPrompt = `Imagem realista de um móvel planejado: ${prompt}. Estilo moderno, acabamento premium, iluminação profissional, fundo neutro, alta qualidade, detalhado.`;

    const response = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        prompt: enhancedPrompt,
        n: 1,
        size: '512x512'
      })
    });

    if (!response.ok) {
      throw new Error('Erro na geração de imagem');
    }

    const data = await response.json();
    return data.data[0].url;
  }

  generateImage.addEventListener('click', () => {
    const prompt = aiPrompt.value.trim() || 'Projeto de móvel com acabamento premium e detalhes modernos.';
    const card = document.createElement('div');
    card.className = 'ai-card generating';
    card.innerHTML = `
      <div class="ai-card-image">
        <div class="loading-spinner"></div>
      </div>
      <div class="ai-card-content">
        <h4>Gerando imagem...</h4>
        <p>${prompt}</p>
        <p class="ai-tag">Processando com IA</p>
      </div>
    `;

    aiCards.prepend(card);
    const cards = aiCards.querySelectorAll('.ai-card');
    if (cards.length > 4) {
      aiCards.removeChild(cards[cards.length - 1]);
    }

    // Chamar API do DALL-E para gerar imagem real
    generateImageWithDALL(prompt).then(imageUrl => {
      card.classList.remove('generating');
      card.innerHTML = `
        <div class="ai-card-image" style="background-image: url('${imageUrl}'); background-size: cover; background-position: center;"></div>
        <div class="ai-card-content">
          <h4>Imagem gerada por IA</h4>
          <p>${prompt}</p>
          <p class="ai-tag">Amostra real gerada</p>
        </div>
      `;
    }).catch(error => {
      console.error('Erro ao gerar imagem:', error);
      card.classList.remove('generating');
      card.innerHTML = `
        <div class="ai-card-image" style="background: linear-gradient(135deg, #c8a97e 0%, #1f1f1f 100%);"></div>
        <div class="ai-card-content">
          <h4>Erro na geração</h4>
          <p>${prompt}</p>
          <p class="ai-tag">Amostra simulada</p>
        </div>
      `;
    });
  });

  function insertChatMessage(role, text, typing = false) {
    const message = document.createElement('div');
    message.className = `ai-message ${role}${typing ? ' typing' : ''}`;
    message.innerHTML = `
      <div class="message-label">${role === 'user' ? 'Você' : 'Assistente'}</div>
      <div>${text.replace(/\n/g, '<br>')}</div>
    `;
    aiChatWindow.appendChild(message);
    aiChatWindow.scrollTop = aiChatWindow.scrollHeight;
    return message; // Retornar para poder remover depois
  }
}

function updateHeader() {
  const header = document.querySelector('.header');
  header.style.background = window.scrollY > 50 ? 'rgba(0,0,0,.88)' : 'rgba(8,8,8,.65)';
}

function formatCurrency(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Inicialização
window.addEventListener('DOMContentLoaded', () => {
  // Inicializar configurador
  new FurnitureConfigurator();
  initAiGenerator();

  // Header scroll effect
  updateHeader();
  window.addEventListener('scroll', updateHeader);

  // Menu mobile
  const menuToggle = document.querySelector('.menu-toggle');
  const header = document.querySelector('.header');
  const navLinks = document.querySelectorAll('.header nav a');

  menuToggle?.addEventListener('click', () => {
    header.classList.toggle('open');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (header.classList.contains('open')) {
        header.classList.remove('open');
      }
    });
  });

  // Formulário de contato
  const contactForm = document.querySelector('.contact-form');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    // Validação básica
    if (!data.name || !data.email || !data.message) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    // Simulação de envio
    const message = encodeURIComponent(
      `Olá DMP PRO! Meu nome é ${data.name}.\n\n${data.message}\n\nE-mail: ${data.email}\nTelefone: ${data.phone || 'Não informado'}\nAssunto: ${data.subject}`
    );

    const whatsappUrl = `https://wa.me/5588921863394?text=${message}`;
    window.open(whatsappUrl, '_blank');

    // Reset do formulário
    contactForm.reset();
    alert('Mensagem enviada com sucesso! Você será redirecionado para o WhatsApp.');
  });
});
