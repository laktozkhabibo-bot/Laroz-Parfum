import { BASE_PATH } from "@/lib/catalog";

// "/" → "/ar/" (or the language the visitor chose before). Works without a server.
export default function RootRedirect() {
  const target = `${BASE_PATH}/ar/`;
  const js = `(function(){var l='ar';try{var s=localStorage.getItem('laroz:locale');if(s==='tr'||s==='en'||s==='ar')l=s}catch(e){}location.replace('${BASE_PATH}/'+l+'/'+location.hash)})()`;
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <link rel="canonical" href={target} />
      <script dangerouslySetInnerHTML={{ __html: js }} />
      <p style={{ padding: 24, textAlign: "center" }}>
        <a href={target}>لاروز للعطور — Laroz Parfum</a>
      </p>
    </>
  );
}
