import { IgrColumn, IgrGrid, IgrActionStrip, IgrGridEditingActions } from "@infragistics/igniteui-react-grids";
import type { IgcGridComponentEventMap } from "igniteui-webcomponents-grids";
import { employeeData } from "./data/employeeData";
export const App = () => {
  const handleRowDelete = (args: IgcGridComponentEventMap["rowDelete"]) => {
    const name = args.detail.rowData.name;
    const confirmed = window.confirm(`${name} さんの行を削除してもよろしいですか？`);
    if (!confirmed) {
      args.detail.cancel = true;
      return;
    }
  };
  return (
    <div style={{ maxWidth: 800, padding: 24, margin: "auto", display: "flex", flexDirection: "column", gap: 24 }}>
      <IgrGrid data={employeeData} autoGenerate={false} height="400px" width="100%" primaryKey="id" onRowDelete={handleRowDelete}>
        <IgrActionStrip>
          <IgrGridEditingActions deleteRow={true} editRow={false}></IgrGridEditingActions>
        </IgrActionStrip>
        <IgrColumn field="name" header="Name" />
        <IgrColumn field="department" header="Department" />
        <IgrColumn field="position" header="Position" />
        <IgrColumn field="city" header="City" />
      </IgrGrid>
    </div>
  );
};
