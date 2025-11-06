import { Wrench, Phone, MapPin, Clock, Star, CheckCircle } from "lucide-react";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gradient-to-r from-blue-700 to-blue-900 text-white shadow-lg">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Wrench className="h-8 w-8" />
            <span className="text-2xl font-bold">Auto Peças O Santana</span>
          </div>
          <div className="hidden md:flex space-x-6">
            <a href="#produtos" className="hover:text-yellow-300 transition">
              Produtos
            </a>
            <a href="#servicos" className="hover:text-yellow-300 transition">
              Serviços
            </a>
            <a href="#contato" className="hover:text-yellow-300 transition">
              Contato
            </a>
          </div>
        </nav>
      </header>

      <section className="relative bg-gradient-to-br from-blue-900 to-blue-800 text-white py-24">
        <div className="container mx-auto px-4 flex justify-btween flex-row gap-80">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Peças de Qualidade para Seu Veículo
            </h1>
            <p className="text-xl mb-8 text-gray-300">
              Desde 1992 fornecendo as melhores autopeças com garantia e preços
              competitivos.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contato"
                className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 px-8 py-4 rounded-lg font-semibold transition transform hover:scale-105 shadow-lg"
              >
                Solicitar Orçamento
              </a>
              <a
                href="#produtos"
                className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-100 transition transform hover:scale-105 shadow-lg"
              >
                Ver Catálogo
              </a>
            </div>
          </div>
          <div className="flex justify-end">
            <img
              src="/loja.png"
              alt="O Santana"
              className=" min-w-96 pr-2 pl-0 shadow-2xl rounded-2xl"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-yellow-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-8 w-8 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold mb-3">Peças Originais</h3>
              <p className="text-gray-600">
                Trabalhamos apenas com peças originais e de primeira linha,
                garantindo qualidade e durabilidade.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Star className="h-8 w-8 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold mb-3">Melhor Atendimento</h3>
              <p className="text-gray-600">
                Equipe especializada pronta para ajudar você a encontrar
                exatamente o que precisa.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Clock className="h-8 w-8 text-blue-700" />
              </div>
              <h3 className="text-xl font-bold mb-3">Entrega Rápida</h3>
              <p className="text-gray-600">
                Estoque amplo e entrega ágil para você não perder tempo.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="produtos" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Nossos Produtos</h2>
            <p className="text-gray-600 text-lg">
              Amplo catálogo de peças para todas as marcas e modelos
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Filtros", desc: "Óleo, ar, combustível e cabine" },
              { name: "Correias", desc: "Correias, mangueiras e componentes" },
              { name: "Motor", desc: "Velas, correias e acessórios" },
              { name: "Acessórios", desc: "Tudo para seu veículo" },
            ].map((product, index) => (
              <div
                key={index}
                className="bg-yellow-50 p-6 rounded-lg hover:shadow-lg transition border border-yellow-200 hover:border-blue-700"
              >
                <h3 className="text-xl font-bold mb-2 text-blue-900">
                  {product.name}
                </h3>
                <p className="text-gray-600">{product.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="servicos"
        className="py-20 bg-gradient-to-br from-blue-700 to-blue-900 text-white"
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Por que escolher a Auto Peças O Santana?
            </h2>
            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="bg-yellow-400/10 backdrop-blur-sm p-6 rounded-lg border border-yellow-400/30">
                <h3 className="text-2xl font-bold mb-3">Experiência</h3>
                <p className="text-yellow-100">
                  Mais de 30 anos no mercado, atendendo com excelência
                </p>
              </div>
              <div className="bg-yellow-400/10 backdrop-blur-sm p-6 rounded-lg border border-yellow-400/30">
                <h3 className="text-2xl font-bold mb-3">Garantia</h3>
                <p className="text-yellow-100">
                  Todas as peças com garantia de fábrica
                </p>
              </div>
              <div className="bg-yellow-400/10 backdrop-blur-sm p-6 rounded-lg border border-yellow-400/30">
                <h3 className="text-2xl font-bold mb-3">Variedade</h3>
                <p className="text-yellow-100">
                  Milhares de peças para todas as marcas
                </p>
              </div>
              <div className="bg-yellow-400/10 backdrop-blur-sm p-6 rounded-lg border border-yellow-400/30">
                <h3 className="text-2xl font-bold mb-3">Preço Justo</h3>
                <p className="text-yellow-100">
                  Preços competitivos sem abrir mão da qualidade
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contato" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Entre em Contato</h2>
              <p className="text-gray-600 text-lg">
                Estamos prontos para atender você
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-yellow-50 rounded-lg border border-blue-700">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Phone className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="font-bold mb-2 text-blue-900">Telefone</h3>
                <p className="text-gray-600">(86) 3218-5026</p>
                <p className="text-gray-600">(86) 3218-1064</p>
              </div>

              <div className="text-center p-6 bg-yellow-50 rounded-lg border border-blue-700">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <MapPin className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="font-bold mb-2 text-blue-900">Endereço</h3>
                <p className="text-gray-600">Av. Miguel Rosa, 5277</p>
                <p className="text-gray-600">Teresina - PI</p>
                <p className="text-gray-600">Av. Barão de Gurguéia, 3784 </p>
                <p className="text-gray-600">Teresina - PI</p>
              </div>

              <div className="text-center p-6 bg-yellow-50 rounded-lg border border-blue-700">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Clock className="h-8 w-8 text-blue-700" />
                </div>
                <h3 className="font-bold mb-2 text-blue-900">Horário</h3>
                <p className="text-gray-600">Seg a Sex: 8h às 18h</p>
                <p className="text-gray-600">Sábado: 8h às 13h</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-blue-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Wrench className="h-6 w-6 text-yellow-400" />
            <span className="text-xl font-bold">Auto Peças O Santana</span>
          </div>
          <p className="text-blue-200">
            © 2025 Auto Peças O Santana. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
