const TEMPLATE =
  "systems/deathinspace/templates/dialog/ability-check-dialog.html";

export default async function openAbilityCheckDialog(actor, ability) {
  const template = await foundry.applications.handlebars.renderTemplate(
    TEMPLATE,
    {
      hasVoidPoints: actor.hasVoidPoints,
      voidPointsClass: actor.hasVoidPoints ? "enabled" : "disabled",
    },
  );
  const content = document.createElement("div");
  content.innerHTML = template;

  const formData = await foundry.applications.api.DialogV2.input({
    id: "ability-check-dialog",
    classes: ["deathinspace"],
    window: { title: game.i18n.localize("DIS.AbilityCheck") },
    position: { width: 420 },
    content,
    ok: { label: game.i18n.localize("DIS.Roll") },
    rejectClose: false,
    actions: {
      toggleVoidPoint: (event, target) => {
        const dialogContent = target.closest(".ability-check-dialog");
        const normalRoll = dialogContent.querySelector(
          'input[name="roll-type"][value="normal"]',
        );
        const advantageRoll = dialogContent.querySelector(
          'input[name="roll-type"][value="advantage"]',
        );
        normalRoll.checked = !target.checked;
        advantageRoll.checked = target.checked;
      },
    },
  });
  if (!formData) return;

  const useVoidPoint = Boolean(formData["use-void-point"]);
  await actor.rollAbilityCheck(
    ability,
    formData["roll-type"],
    Boolean(formData.opposed),
    useVoidPoint,
  );
}
