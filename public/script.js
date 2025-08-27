// News Collector JavaScript

class NewsCollector {
    constructor() {
        this.newsData = [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.showWelcomeMessage();
    }

    bindEvents() {
        document.getElementById('searchForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.searchNews();
        });

        document.getElementById('saveToSheetsBtn').addEventListener('click', () => {
            this.saveToGoogleSheets();
        });

        document.getElementById('sendEmailBtn').addEventListener('click', () => {
            this.sendEmail();
        });
    }

    showWelcomeMessage() {
        console.log('🗞️ Coletor de Notícias iniciado!');
        console.log('💡 Para funcionalidades completas (Google Sheets e Email), conecte ao Supabase');
    }

    async searchNews() {
        const keyword = document.getElementById('keyword').value.trim();
        const language = document.getElementById('language').value;
        const sortBy = document.getElementById('sortBy').value;

        if (!keyword) {
            this.showAlert('Por favor, digite uma palavra-chave.', 'warning');
            return;
        }

        this.showLoading(true);
        this.hideResults();

        try {
            // Simulating API call - In real implementation, you would use NewsAPI or similar
            // For demo purposes, we'll use mock data
            const mockNews = this.generateMockNews(keyword);
            
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            this.newsData = mockNews;
            this.displayNews(mockNews, keyword);
            
        } catch (error) {
            console.error('Erro ao buscar notícias:', error);
            this.showAlert('Erro ao buscar notícias. Tente novamente.', 'danger');
            this.showNoResults();
        } finally {
            this.showLoading(false);
        }
    }

    generateMockNews(keyword) {
        const sources = ['Reuters', 'BBC', 'CNN', 'The Guardian', 'Associated Press', 'Yahoo News'];
        const mockNews = [];

        for (let i = 0; i < 6; i++) {
            mockNews.push({
                title: `${keyword} - Notícia importante sobre o tema (${i + 1})`,
                description: `Esta é uma descrição detalhada sobre ${keyword}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
                url: `https://example.com/news/${keyword.toLowerCase()}-${i + 1}`,
                urlToImage: `https://picsum.photos/400/200?random=${i + 1}`,
                publishedAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
                source: {
                    name: sources[Math.floor(Math.random() * sources.length)]
                }
            });
        }

        return mockNews;
    }

    displayNews(articles, keyword) {
        const container = document.getElementById('newsContainer');
        const resultsTitle = document.getElementById('resultsTitle');
        
        if (articles.length === 0) {
            this.showNoResults();
            return;
        }

        resultsTitle.textContent = `${articles.length} notícias encontradas para "${keyword}"`;
        container.innerHTML = '';

        articles.forEach((article, index) => {
            const newsCard = this.createNewsCard(article, index);
            container.appendChild(newsCard);
        });

        this.showResults();
        this.animateCards();
    }

    createNewsCard(article, index) {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4 mb-4';

        const publishedDate = new Date(article.publishedAt).toLocaleDateString('pt-BR');
        const timeAgo = this.getTimeAgo(article.publishedAt);

        col.innerHTML = `
            <div class="news-card fade-in-up" style="animation-delay: ${index * 0.1}s">
                <img src="${article.urlToImage || 'https://via.placeholder.com/400x200?text=Sem+Imagem'}" 
                     alt="Imagem da notícia" class="news-image" 
                     onerror="this.src='https://via.placeholder.com/400x200?text=Sem+Imagem'">
                <div class="news-content">
                    <h5 class="news-title">${article.title}</h5>
                    <p class="news-description">${article.description || 'Descrição não disponível.'}</p>
                    <div class="news-meta">
                        <span class="news-source">${article.source.name}</span>
                        <span>${timeAgo}</span>
                    </div>
                    <a href="${article.url}" target="_blank" class="news-link">
                        <i class="fas fa-external-link-alt me-1"></i>
                        Ler mais
                    </a>
                </div>
            </div>
        `;

        return col;
    }

    getTimeAgo(dateString) {
        const now = new Date();
        const published = new Date(dateString);
        const diffInHours = Math.floor((now - published) / (1000 * 60 * 60));

        if (diffInHours < 1) return 'Há poucos minutos';
        if (diffInHours < 24) return `Há ${diffInHours} hora${diffInHours > 1 ? 's' : ''}`;
        
        const diffInDays = Math.floor(diffInHours / 24);
        return `Há ${diffInDays} dia${diffInDays > 1 ? 's' : ''}`;
    }

    saveToGoogleSheets() {
        if (this.newsData.length === 0) {
            this.showAlert('Nenhuma notícia para salvar. Faça uma busca primeiro.', 'warning');
            return;
        }

        // This would require backend integration with Google Sheets API
        this.showAlert('Para salvar no Google Sheets, conecte seu projeto ao Supabase para acessar APIs backend.', 'info');
        
        // Simulate saving process
        const button = document.getElementById('saveToSheetsBtn');
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Salvando...';
        button.disabled = true;

        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
            console.log('Dados que seriam salvos no Google Sheets:', this.newsData);
        }, 2000);
    }

    sendEmail() {
        if (this.newsData.length === 0) {
            this.showAlert('Nenhuma notícia para enviar. Faça uma busca primeiro.', 'warning');
            return;
        }

        // This would require backend integration for email sending
        this.showAlert('Para enviar emails, conecte seu projeto ao Supabase para acessar APIs backend.', 'info');
        
        // Simulate email sending process
        const button = document.getElementById('sendEmailBtn');
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...';
        button.disabled = true;

        setTimeout(() => {
            button.innerHTML = originalText;
            button.disabled = false;
            console.log('Email que seria enviado:', this.formatEmailContent());
        }, 2000);
    }

    formatEmailContent() {
        const keyword = document.getElementById('keyword').value;
        let emailContent = `Relatório de Notícias - ${keyword}\n\n`;
        
        this.newsData.forEach((article, index) => {
            emailContent += `${index + 1}. ${article.title}\n`;
            emailContent += `   Fonte: ${article.source.name}\n`;
            emailContent += `   Link: ${article.url}\n\n`;
        });

        return emailContent;
    }

    showLoading(show) {
        document.getElementById('loadingSpinner').classList.toggle('d-none', !show);
    }

    showResults() {
        document.getElementById('resultsSection').classList.remove('d-none');
        document.getElementById('noResults').classList.add('d-none');
    }

    hideResults() {
        document.getElementById('resultsSection').classList.add('d-none');
        document.getElementById('noResults').classList.add('d-none');
    }

    showNoResults() {
        document.getElementById('noResults').classList.remove('d-none');
        document.getElementById('resultsSection').classList.add('d-none');
    }

    animateCards() {
        const cards = document.querySelectorAll('.news-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    showAlert(message, type = 'primary') {
        // Create Bootstrap alert
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        alertDiv.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
        
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;

        document.body.appendChild(alertDiv);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 5000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new NewsCollector();
});

// Add some utility functions
window.newsCollector = {
    exportToCSV: function() {
        // Function to export news data to CSV
        console.log('Exportar para CSV - Funcionalidade disponível com backend');
    },
    
    filterBySource: function(source) {
        // Function to filter news by source
        console.log(`Filtrar por fonte: ${source}`);
    },
    
    searchByDate: function(date) {
        // Function to search news by date
        console.log(`Buscar por data: ${date}`);
    }
};