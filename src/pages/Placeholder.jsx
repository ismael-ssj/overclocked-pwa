import PageHeader from "../components/PageHeader";

// Página temporal: se reemplaza por la real en cada tarea siguiente
export default function Placeholder({ title, desc }) {
  return (
    <>
      <PageHeader title={title} desc={desc} />
      <div className="container-page py-10">
        <div className="panel p-6 text-mist/80">
          Esta sección se construirá en una próxima tarea.
        </div>
      </div>
    </>
  );
}
