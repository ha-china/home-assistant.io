---
description: 有关如何将自定义面板添加到 Home Assistant 前端的说明。
ha_release: 0.26
ha_domain: panel_custom
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**自定义面板** {% term integration %} 允许你使用 JavaScript 编写自己的面板，并将它们添加到 Home Assistant。有关[如何构建自己的面板的说明](https://contributors.home-assistant.io/frontend/custom-ui/panel/)，请参阅开发者文档。

要在你的安装中启用自定义面板，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
panel_custom:
  - name: my-panel
    sidebar_title: TodoMVC
    sidebar_icon: mdi:work
    url_path: my-todomvc
    module_url: /local/my-panel.js
    config:
      who: world
```

{% tip %}
将你的自定义面板存储在 `<config>/www` 中，以便它们可以在前端的 `/local` 路径下访问。
{% endtip %}

{% configuration %}
name:
  description: 渲染你的面板的 Web 集成名称。
  required: true
  type: string
sidebar_title:
  description: 侧边栏中该面板的友好标题。省略它意味着没有侧边栏条目（但仍可通过 URL 访问）。
  required: false
  type: string
sidebar_icon:
  description: 条目的图标。从 [Material Design Icons](https://pictogrammers.com/library/mdi/) 中选择一个图标用于你的输入，并在名称前加上 `mdi:` 前缀。例如 `mdi:car`、`mdi:ambulance` 或 `mdi:motorbike`。
  required: false
  default: "mdi:bookmark"
  type: icon
url_path:
  description: 你的面板将在前端中可用的 URL。如果省略，将默认为面板名称。
  required: false
  type: string
js_url:
  description: 包含你的面板 JavaScript 的 URL。如果与 `module_url` 一起使用，将仅提供给使用前端 ES5 构建版本的用户。
  required: false
  type: string
module_url:
  description: 包含你的面板 JavaScript 模块的 URL。作为 JavaScript 模块而不是脚本加载。如果与 `js_url` 一起使用，将仅提供给使用前端 "latest" 构建版本的用户。
  required: false
  type: string
config:
  description: 在实例化时传递给你的 Web 组件的配置。
  required: false
  type: list
require_admin:
  description: 是否需要管理员访问权限才能看到此面板。
  required: false
  type: boolean
  default: false
embed_iframe:
  description: 设置为 `true` 以将面板嵌入 iframe 中。如果面板使用 React 框架或包含冲突的 Web 组件，则此设置是必要的。
  required: false
  default: false
  type: boolean
trust_external_script:
  description: 默认情况下，用户在从外部源加载脚本之前必须进行确认。将此设置为 `true` 将省略此确认。
  required: false
  default: false
  type: boolean
{% endconfiguration %}
