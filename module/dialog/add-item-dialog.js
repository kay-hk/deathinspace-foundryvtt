const TEMPLATE = "systems/deathinspace/templates/dialog/add-item-dialog.html";

export default async function openAddItemDialog(actor) {
  const template = await foundry.applications.handlebars.renderTemplate(
    TEMPLATE,
    {},
  );
  const content = document.createElement("div");
  content.innerHTML = template;

  const formData = await foundry.applications.api.DialogV2.input({
    id: "add-item-dialog",
    classes: ["deathinspace"],
    window: { title: game.i18n.localize("DIS.AddItem") },
    position: { width: 420 },
    content,
    ok: { label: game.i18n.localize("DIS.Add") },
  });
  if (!formData) return;

  const itemData = {
    name: formData.itemname,
    type: formData.itemtype,
    system: {},
  };
  await actor.createEmbeddedDocuments("Item", [itemData]);
}
