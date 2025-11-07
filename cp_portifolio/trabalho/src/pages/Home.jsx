function Home() {
  return (
    <section className="text-center mt-10">
      <img
        src="/images/sofia.jpg"
        alt="Sofia Viegas Bomeny"
        className="w-40 h-40 object-cover rounded-full mx-auto border-4 border-rose-300 shadow-lg mb-6"
      />
      <h2 className="text-3xl font-bold text-gray-800">Sofia Viegas Bomeny</h2>
      <p className="mt-4 max-w-xl mx-auto text-gray-700 leading-relaxed">
        Estudante de <strong>Engenharia de Software</strong> na FIAP e colaboradora da área de TI do 
        <strong> WTC Business Club</strong>. Atuo com suporte, análise de sistemas e implementação 
        de novas soluções técnicas para otimizar processos internos.
      </p>
      <p className="mt-3 max-w-xl mx-auto text-gray-600">
        Tenho 19 anos e também participo de programas sociais, servindo alimentos e visitando pessoas 
        em situação de vulnerabilidade. 💗
      </p>
    </section>
  );
}
export default Home;
