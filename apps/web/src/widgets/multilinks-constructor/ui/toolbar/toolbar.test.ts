import type { Link } from "~shared/api/backend";

import { UITooltipProvider } from "@links/ui";
import { mount } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, nextTick } from "vue";
import { LinkStatus, LinksApi } from "~shared/api/backend";

import { useConstructorStore } from "../../model";
import Toolbar from "./toolbar.vue";

const link: Link = {
  id: "link-1",
  slug: "maya",
  title: "Maya's links",
  blocks: [],
  seo: {},
  background: "",
  theme: null,
  status: LinkStatus.DRAFT,
  updatedAt: "2026-12-26T00:00:00.000Z",
};

describe("constructor header", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("shows the page title and slug and follows the store's save state", async () => {
    const pinia = createPinia();
    setActivePinia(pinia);
    vi.spyOn(LinksApi, "getLink").mockResolvedValue(link);
    const store = useConstructorStore();
    await store.setupStore("link-1");

    const wrapper = mount(
      defineComponent({
        components: { Toolbar, UITooltipProvider },
        template: "<UITooltipProvider><Toolbar /></UITooltipProvider>",
      }),
      {
        global: {
          plugins: [pinia],
          stubs: {
            NuxtLink: { template: "<a><slot /></a>" },
            NuxtLinkLocale: { template: "<a><slot /></a>" },
          },
        },
      },
    );
    const save = wrapper.get("[data-testid='constructor-save']");
    const state = () => wrapper.get("[data-testid='constructor-save-state']").attributes("data-state");

    const titleInput = wrapper.get("[data-testid='constructor-page-title']").element as HTMLInputElement;
    expect(titleInput.value).toBe("Maya's links");
    expect(wrapper.text()).toContain("/maya");
    expect(state()).toBe("saved");
    expect(save.attributes("disabled")).toBeDefined();
    expect(wrapper.get("[data-testid='constructor-undo']").attributes("disabled")).toBeDefined();
    expect(wrapper.get("[data-testid='constructor-redo']").attributes("disabled")).toBeDefined();

    store.setTitle("Renamed");
    await nextTick();

    expect(state()).toBe("unsaved");
    expect(save.attributes("disabled")).toBeUndefined();

    await wrapper.get("[data-testid='constructor-mobile-panel']").trigger("click");
    expect(wrapper.findComponent(Toolbar).emitted("openPanel")).toHaveLength(1);
  });
});
