/**
 * @page HomePage
 * @summary Home page displaying Monster Energy catalog
 * @domain catalog
 * @type page-component
 * @category catalog
 *
 * @routing
 * - Path: /
 * - Params: none
 * - Query: none
 * - Guards: none
 */
export const HomePage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center">
        <h1 className="text-4xl font-monster font-bold text-monster-black mb-4">MONSTER ENERGY</h1>
        <p className="text-xl text-gray-600 mb-8">Catálogo de Produtos</p>
        <div className="bg-white rounded-lg shadow-md p-8">
          <p className="text-gray-700">
            Bem-vindo ao catálogo Monster Energy. A estrutura está pronta para receber as
            funcionalidades.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
