type Fact = {lines: string[]; source: string; href: string}
const fact=(source:string,href:string,...lines:string[]):Fact=>({lines,source,href})

const ai=fact('Agencia Internacional de Energía','https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary','La AIE proyecta que los centros de datos casi duplicarán su consumo.','De 485 TWh en 2025 a 950 TWh en 2030.')
const renewables=fact('IRENA · Costos de generación 2024','https://www.irena.org/-/media/Files/IRENA/Agency/Publication/2025/Jul/IRENA_TEC_RPGC_in_2024_Summary_2025.pdf#page=3','En 2024, el 91 % de la nueva capacidad renovable a gran escala','generaba electricidad a menor costo que la alternativa fósil nueva más barata.')
const primes=fact('NIST · Teoría de números','https://dlmf.nist.gov/27.16','Los números primos son una de las bases del cifrado RSA.','Una idea de matemática pura terminó protegiendo información digital.')

export const careerFacts:Readonly<Record<string,readonly Fact[]>>={
  C01:[fact('NASA · Ingeniería de sistemas','https://www.nasa.gov/reference/system-engineering-handbook-appendix/','La NASA compara posibles diseños antes de elegir uno.','Contrasta requisitos, costos e incertidumbres en un mismo estudio.')],
  C02:[fact('NASA · Monitoreo de incendios','https://science.nasa.gov/earth/explore/wildfires-and-climate-change/','La NASA usa datos satelitales para mapear incendios casi en tiempo real.'),primes],
  C03:[fact('NIST · Desarrollo seguro de software','https://csrc.nist.gov/pubs/sp/800/218/final','La seguridad se puede incorporar durante todo el desarrollo del software.','El NIST reúne prácticas para reducir vulnerabilidades antes de publicar.')],
  C04:[fact('CISA · Seguridad de las cuentas','https://www.cisa.gov/sites/default/files/2024-12/guidance-mobile-communications-best-practices.pdf#page=2','Una llave física puede añadir protección a una cuenta con contraseña.')],
  C05:[fact('Departamento de Energía de EE. UU. · LED','https://www.energy.gov/cmei/ssl/led-basics','Un LED produce luz con un semiconductor, sin filamento incandescente.')],
  C06:[fact('NIST · Mapa del flujo de valor','https://www.nist.gov/mep/value-stream-mapping','Una fábrica puede dibujar el viaje de un producto y su información.','Ese mapa ayuda a encontrar demoras e inventario acumulado.')],
  C07:[fact('FHWA · Diseño de puentes','https://www.fhwa.dot.gov/bridge/pubs/hif17019.pdf#page=171','Las juntas de un puente permiten que su estructura se mueva.','Así se adapta a cambios de temperatura.')],
  C08:[fact('Departamento de Energía de EE. UU. · Bombas de calor','https://www.energy.gov/articles/pump-your-savings-heat-pumps','Una bomba de calor calienta una casa trasladando calor desde afuera.')],
  C09:[fact('NOAA · Humedales','https://oceanservice.noaa.gov/facts/wetland.html','Los humedales pueden filtrar el agua y retener sedimentos.')],
  C10:[fact('Servicio Geológico de EE. UU. · Drenaje minero','https://www.usgs.gov/publications/acid-mine-drainage','Con aire y agua, ciertos minerales pueden generar drenaje ácido.')],
  C11:[fact('OMS · Viruela','https://www.who.int/emergencies/situations/smallpox','En 1980, la OMS declaró erradicada la viruela.','Fue el resultado de una campaña mundial de vacunación y vigilancia.')],
  C12:[fact('OMS · Higiene de manos','https://www.who.int/publications/m/item/five-moments-for-hand-hygiene','La OMS distingue cinco momentos de higiene de manos durante el cuidado.')],
  C13:[fact('APA · Efecto de desinformación','https://dictionary.apa.org/misinformation-effect','Una información engañosa posterior puede alterar lo que una persona recuerda.')],
  C14:[fact('NIDCR · Caries dental','https://www.nidcr.nih.gov/health-info/tooth-decay','Las bacterias de la boca pueden producir ácidos que dañan el esmalte.')],
  C15:[fact('OMS · Alimentación saludable','https://www.who.int/en/news-room/fact-sheets/detail/healthy-diet','Menestras, frutas y cereales integrales aportan fibra de forma natural.')],
  C16:[fact('OpenStax · Diseño de organizaciones','https://openstax.org/books/principles-management/pages/10-1-organizational-structures-and-design','Hay organizaciones que agrupan equipos por producto y otras por función.')],
  C17:[fact('OpenStax · Contabilidad por devengo','https://openstax.org/books/principles-finance/pages/4-2-economic-basis-for-accrual-accounting','Una venta puede registrarse antes de que el dinero llegue a caja.')],
  C18:[fact('OpenStax · Costo de oportunidad','https://openstax.org/books/principles-microeconomics-3e/pages/2-1-how-individuals-make-choices-based-on-their-budget-constraint','El costo de elegir también incluye tu mejor alternativa descartada.')],
  C19:[fact('OpenStax · Posicionamiento de producto','https://openstax.org/books/principles-marketing/pages/5-6-product-positioning','Un mapa de posicionamiento muestra cómo se perciben marcas frente a otras.')],
  C20:[fact('Cámara de Comercio Internacional · Incoterms','https://iccwbo.org/business-solutions/incoterms-rules/','Términos como FOB reparten costos y riesgos entre comprador y vendedor.')],
  C21:[fact('Naciones Unidas · Declaración Universal de Derechos Humanos','https://www.un.org/es/about-us/universal-declaration-of-human-rights','El artículo 19 protege expresar opiniones y también buscar y recibir información.')],
  C22:[fact('UNESCO · Verificación de información','https://www.unesco.org/en/articles/world-rewards-speed-trust-begins-pause','Verificar de dónde salió una afirmación ayuda a frenar la desinformación.')],
  C23:[fact('APA · Guía sobre el aprendizaje','https://www.apa.org/ed/precollege/undergrad/college-teaching-guide.pdf#page=9','Intentar recordar una idea de memoria puede ayudarte a aprenderla.')],
  C24:[fact('Federación Internacional de Trabajadores Sociales','https://www.ifsw.org/what-is-social-work/global-definition-of-social-work/definicion-global-del-trabajo-social/','El trabajo social también cambia condiciones de una comunidad para ampliar derechos.')],
  C25:[fact('Departamento de Energía de EE. UU. · Diseño solar pasivo','https://www.energy.gov/sites/default/files/2021-08/ES-Passive%20Solar%20design_081321.pdf#page=2','Un muro de ladrillo puede almacenar calor del sol y liberarlo después.')],
  C26:[fact('W3C · Contraste accesible','https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html','El estándar WCAG pide un contraste mínimo de 4,5:1 para texto normal.')],
  C27:[fact('Git · Ramas de código','https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell','Una rama de Git permite probar cambios sin modificar la rama principal.')],
  C28:[fact('NIST · Computación en la nube','https://www.nist.gov/publications/nist-definition-cloud-computing','En la nube, puedes ampliar y reducir recursos según la demanda.')],
  C29:[fact('Microsoft · Configuración de inicio','https://support.microsoft.com/es-es/windows/experience/startup-boot/windows-startup-settings','El modo seguro inicia Windows con lo básico para aislar fallos.')],
  C30:[fact('MDN · Consultas de medios','https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Media_queries','Una web puede cambiar su diseño según el ancho de la pantalla.')],
  C31:[fact('NIST · Automatización en manufactura','https://www.nist.gov/mep/robotics-and-manufacturing-automation','En manufactura, la robótica permite automatizar tareas repetitivas de producción.')],
  C32:[fact('Departamento de Energía de EE. UU. · Frenado regenerativo','https://afdc.energy.gov/fueleconomy/animations/hybrids/hybrid/hybridbraking.html','Al frenar, un vehículo híbrido puede recuperar energía para su batería.')],
  C33:[fact('Departamento de Energía de EE. UU. · Motores industriales','https://www.energy.gov/sites/prod/files/2014/04/f15/motor_tip_sheet11.pdf#page=1','Un variador de frecuencia ajusta la velocidad de un motor eléctrico.'),renewables],
  C34:[fact('AHRQ · Comunicación entre equipos','https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html','SBAR organiza un relevo en cuatro partes para comunicar lo esencial.')],
  C35:[fact('FAO · Reducir el desperdicio de alimentos','https://www.fao.org/platform-food-loss-waste/food-waste/food-waste-reduction/how-to-reduce-your-food-waste/','En un bufé, servir porciones pequeñas y repetir ayuda a desperdiciar menos.')],
  C36:[fact('SBA · Punto de equilibrio','https://www.sba.gov/counseling/plan-your-business/break-even-point-calculator/','El punto de equilibrio indica cuántas ventas necesitas para cubrir tus costos.')],
  C37:[fact('OpenStax · Partida doble','https://openstax.org/books/introduction-business-2e/pages/14-3-basic-accounting-procedures','La partida doble registra cada operación en al menos dos cuentas.')],
  C38:[fact('GS1 · Identificación de productos','https://support.gs1.org/support/solutions/articles/43000734095-how-do-gs1-gtins-and-barcodes-work-/','Dos botellas del mismo producto pueden tener el mismo código de barras.','El código identifica el producto, no cada unidad.')],
  C39:[fact('Google Analytics · Origen de las visitas','https://support.google.com/analytics/answer/11242870?hl=es-419','Las etiquetas de un enlace permiten identificar la campaña de origen.')],
  C40:[fact('ONU Turismo · Glosario','https://www.untourism.int/glossary-tourism-terms','En estadísticas de turismo, pernoctar distingue al turista del visitante del día.')]
}

export const outsideFacts=[
  {title:'Ingeniería Eléctrica',facts:[ai,renewables]},
  {title:'Matemática pura',facts:[primes]}
]
