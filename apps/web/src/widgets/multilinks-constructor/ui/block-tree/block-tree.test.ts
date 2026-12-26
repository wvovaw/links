import { mount } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";
import { describe, expect, it } from "vitest";
import { nextTick } from "vue";

import { useConstructorStore } from "../../model";
import BlockTree from "./block-tree.vue";

function renderTree() {
  const pinia = createPinia();
  setActivePinia(pinia);
  const store = useConstructorStore();
  /* The store's state array is module-level and mutated in place, so it carries blocks between tests. */
  store.blocks.length = 0;
  store.addBlock("Button");
  store.addBlock("Heading");
  const wrapper = mount(BlockTree, { global: { plugins: [pinia] } });
  return { store, wrapper };
}

describe("block tree", () => {
  it("numbers the page blocks and marks the selected one", async () => {
    const { store, wrapper } = renderTree();
    store.selectBlock(store.blocks[0]!.id);
    await nextTick();
    const rows = wrapper.findAll("[data-testid='block-tree-row']");

    expect(rows).toHaveLength(2);
    expect(rows[0]!.text()).toContain("01");
    expect(rows[0]!.text()).toContain("Button");
    expect(rows[0]!.attributes("aria-current")).toBe("true");
    expect(rows[1]!.text()).toContain("02");
    expect(rows[1]!.attributes("aria-current")).toBeUndefined();
  });

  it("emits the selected block and the add-block request", async () => {
    const { store, wrapper } = renderTree();
    const rows = wrapper.findAll("[data-testid='block-tree-row']");

    await rows[1]!.trigger("click");
    await wrapper.get("[data-testid='block-tree-add']").trigger("click");

    expect(wrapper.emitted("select")).toEqual([[store.blocks[1]!.id]]);
    expect(wrapper.emitted("add")).toHaveLength(1);
  });
});
