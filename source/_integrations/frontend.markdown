---
description: 为 Home Assistant 提供官方前端。
ha_release: 0.7
ha_domain: frontend
---

**Frontend**（前端）{% term integration %} 为控制 Home Assistant 提供官方前端。它默认处于启用状态，除非你已从 {% term "`configuration.yaml`" %} 文件中禁用或移除了 [`default_config:`](/home-assistant/integrations/default_config/) 这一行。如果是这种情况，可以通过在配置中添加以下内容来手动启用它：

```yaml
# Example configuration.yaml entry
frontend:
```

{% configuration %}
  themes:
    description: 允许你定义不同的主题。详情请参阅[定义主题](#defining-themes)。
    required: false
    type: map
    keys:
      "[identifier]":
        description: 在前端中使用的名称。
        required: true
        type: [list, map]
        keys:
          "[css-identifier]":
            description: CSS 标识符。
            required: true
            type: [list, string]
  extra_module_url:
    description: "在 `latest` JavaScript 模式下加载的额外 JavaScript 模块列表。"
    required: false
    type: list
  extra_js_url_es5:
    description: "在 `es5` JavaScript 模式下加载的额外 JavaScript 代码列表。"
    required: false
    type: list
  development_repo:
    description: "允许你指向一个包含前端文件的目录，而不是从预构建的 PyPI 包中获取。对前端开发很有用。更多信息请参阅[前端开发](https://contributors.home-assistant.io/frontend/development/)。"
    required: false
    type: string
  development_pr:
    description: "允许你指向一个包含前端文件的特定前端[拉取请求（pull request）](https://github.com/home-assistant/frontend/pulls)，而不是从预构建的 PyPI 包中获取。对前端开发很有用。这需要设置 `github_token`。更多信息请参阅[前端开发](https://contributors.home-assistant.io/frontend/development/builds/#try-out-a-pull-request)。"
    required: false
    type: integer
  github_token:
    description: "从特定拉取请求获取前端文件时使用的 GitHub 令牌。设置 `development_pr` 时必须提供。更多信息请参阅[创建 GitHub 令牌](https://contributors.home-assistant.io/frontend/development/builds/#create-a-github-token)。"
    required: false
    type: string
{% endconfiguration %}

## 定义主题

### 主题格式

前端集成允许你创建自定义主题来影响用户界面的外观和体验。
{% term "`configuration.yaml`" %} 文件中的配置条目示例：

```yaml
# Example configuration.yaml entry
frontend:
  themes:
    happy:
      primary-color: pink
      accent-color: orange
    sad:
      primary-color: steelblue
      accent-color: darkred
```

上面的示例定义了两个主题，分别名为 `happy` 和 `sad`。对于每个主题，你都可以为 CSS 变量设置值。如果你想提供十六进制颜色值，请用引号将其包裹起来，否则 YAML 会将其视为注释（`primary-color: "#123456"`）。

### 支持的主题变量

#### 主色和强调色

主色和强调色是应用程序的主要颜色。
可以使用 `primary-color` 和 `accent-color` 变量进行修改。

#### 状态颜色

每个实体（entity）都有基于 `domain`、`device_class` 和 `state` 的专属颜色，因此很容易识别。这些颜色用于[仪表盘](/home-assistant/dashboards/)和[历史记录](/home-assistant/integrations/history/)。Home Assistant 拥有适用于大多数用例的默认颜色规则。

以下是支持颜色的域名（domain）列表：`alarm_control_panel`、`alert`、`automation`、`binary_sensor`、`calendar`、`camera`、`climate`、`cover`、`device_tracker`、`fan`、`group`、`humidifier`、`input_boolean`、`light`、`lock`、`media_player`、`person`、`plant`、`remote`、`schedule`、`script`、`siren`、`sun`、`switch`、`timer`、`update` 和 `vacuum`。

颜色规则可以使用主题变量进行自定义：

1. `state-{domain}-{device_class}-{state}-color`
2. `state-{domain}-{state}-color`
3. `state-{domain}-(active|inactive)-color`
4. `state-(active|inactive)-color`

这些变量按列出的顺序进行求值，因此如果多个变量匹配你的实体，将使用第一个匹配项（最具体的一个）。

```yaml
# Example configuration.yaml entry
frontend:
  themes:
    my_theme:
      state-cover-garage-open-color: "#ff0000"
      state-media_player-inactive-color: "#795548"
```

上面的示例为打开的车库门定义了红色，为非活动的媒体播放器定义了棕色。

##### 为某个状态设置固定的时间线颜色

不在上面列表中的域名（如 `sensor`）没有默认的状态颜色。在历史时间线中，自由文本状态（如文本传感器的状态）在首次出现时会从图表调色板中获取下一个颜色，因此下次访问时它可能会有不同的颜色。要保持颜色不变，请在你的主题中进行设置。

1. 查找 Home Assistant 存储的状态：前往 {% my tools_states title="**Settings** > **Tools** > **States**" %} 并找到该实体。
   - 使用此值，而不是时间线显示的翻译后的名称。
2. 将状态转换为变量名：将其写成小写且不带重音符号，并将连续的空格或其他非字母数字字符替换为单个下划线。
   - 例如，`Heating` 变为 `heating`，`Heating/Cooling` 变为 `heating_cooling`。
3. 在你的主题中，添加一个 `state-{domain}-{state}-color` 变量。如果只想为具有特定设备类别的实体着色，请改用 `state-{domain}-{device_class}-{state}-color`。

   ```yaml
   # Example configuration.yaml entry
   frontend:
     themes:
       my_theme:
         state-sensor-heating-color: "#ff9800"
         state-sensor-heating_cooling-color: "#9c27b0"
   ```

4. [重新加载你的主题](/home-assistant/actions/frontend.reload_themes/)，并确保该主题已[应用](#applying-themes)。
   - 结果：历史时间线将以你设置的颜色显示该状态。

### 面板、工具栏和表格背景

以下变量默认未设置。如果你不设置它们，现有的背景将保持不变。

| 变量 | 描述 |
| -------- | ----------- |
| `ha-panel-background` | 所有面板（如设置、历史记录、日志簿、能源、地图和个人资料）背后区域的背景。接受任何 CSS `background` 值（颜色、渐变、图像，包括 `fixed`）。仪表盘不受影响，它们继续使用 `lovelace-background`。 |
| `ha-panel-toolbar-background` | 固定搜索栏（集成、已安装的应用）以及自动化和脚本追踪中标签栏的背景。 | 
| `ha-data-table-background` | 数据表格的背景，包括分组表格的组标题。 |

```yaml
frontend:
  themes:
    my_theme:
      ha-panel-background: "linear-gradient(135deg, #1e3c72, #2a5298) fixed"
      ha-panel-toolbar-background: "rgba(0, 0, 0, 0.3)"
      ha-data-table-background: "transparent"
```

卡片、菜单和表单字段等表面保持它们自己的颜色。要让卡片透出面板背景，还需将 `ha-card-background` 设置为半透明的值。

### 不受支持的主题变量

尽管我们尽力保持一切正常工作，但其他主题变量的行为可能会在不同版本之间发生变化。有关主前端使用的变量的部分列表，请参阅 [color.globals.ts](https://github.com/home-assistant/frontend/blob/master/src/resources/theme/color/color.globals.ts)。

### 深色模式支持

你还可以创建基于默认深色模式主题的主题。新主题也可以同时支持浅色和深色模式，并允许你在用户个人资料页面中切换它们：

{% my profile badge %}

下面是一个展示模式定义的扩展示例：

```yaml
# Example configuration.yaml entry
frontend:
  themes:
    happy:
      primary-color: pink
      text-primary-color: purple
    sad:
      primary-color: steelblue
      modes:
        dark:
          secondary-text-color: slategray
    day_and_night:
      primary-color: coral
      modes:
        light:
          secondary-text-color: olive
        dark:
          secondary-text-color: slategray
```

主题 `happy`：与前面的示例相同。这种旧版格式仍然受支持，并自动使用默认浅色主题作为基础。

主题 `sad`：通过使用新的 `modes` 键以及子键 `dark`，此主题现在将基于默认深色主题。最终的主题规则分三步确定：首先应用默认深色主题的 CSS 变量，然后应用主题顶层中与模式无关的 CSS 变量（在此示例中为 `primary-color: steelblue`），最后将特定于模式的 CSS 变量叠加在上面（`secondary-text-color: slategray`）。

注意：由于此示例主题只定义了 `dark` 模式，因此将自动使用该模式。

主题 `day_and_night`：此主题同时具有 `light` 和 `dark` 模式部分。这告诉前端允许用户从用户个人资料中选择使用哪种模式（默认选择基于系统设置）。无论选择如何，主色都将设置为珊瑚色，但根据所选模式，将使用默认浅色或深色主题作为渲染基础，此外辅助文本颜色将是橄榄色或石板灰。

### 主题配置拆分

与所有配置一样，你可以：

- 直接在 {% term "`configuration.yaml`" %} 文件中指定主题。
- 将它们放入单独的文件（例如 `themes.yaml`）并在配置中包含该文件（`themes: !include themes.yaml`）。
- 创建一个专用文件夹（例如 `my_themes`）并包含该文件夹中的所有文件（`themes: !include_dir_merge_named my_themes`）。

更多详情，请参阅[拆分配置](/home-assistant/docs/configuration/splitting_configuration/)。

请访问我们的[社区论坛](https://community.home-assistant.io/c/29)查找可用的主题。

## 应用主题

当你的 {% term "`configuration.yaml`" %} 文件中启用了主题后，你可以通过两种方式应用它们。

第一种是按用户应用。主题选择器会出现在 {% my profile title="**User profile**" %} 页面上，你可以通过选择侧边栏底部的名字来访问该页面。从下拉列表中选择任何已安装的主题，它会立即被应用。此选择会保存到你的用户个人资料中，因此会应用于你的所有设备。它还会覆盖通过以下动作设置的主题。

<p class='img'>
  <img src='/home-assistant/images/frontend/user-theme.png' alt='Screenshot showing the theme selector on the user profile page' />
  设置主题
</p>

第二种是全系统应用，使用动作。 [设置主题](/home-assistant/actions/frontend.set_theme/)动作为所有人设置默认的浅色和深色主题，例如在白天自动切换为较亮的外观，在夜间切换为较暗的外观。[重新加载主题](/home-assistant/actions/frontend.reload_themes/)动作在你于 YAML 中编辑主题定义后重新加载它们。

{% include integrations/actions.md %}

## 加载额外的 JavaScript

你可以加载额外的自定义 JavaScript。

示例：

```yaml
# Example configuration.yaml entry
frontend:
  extra_module_url:
    - /local/my_module.js
  extra_js_url_es5:
    - /local/my_es5.js
```

在支持它的设备上（`latest` 模式），模块将通过 `import('{{ extra_module_url }}')` 加载。
对于其他设备（`es5` 模式），你可以使用 `extra_js_url_es5`，它将通过 `<script defer src='{{ extra_js_url_es5 }}'></script>` 加载。

ES5 版本和模块版本绝不会同时加载。根据设备是否支持 `import`，要么加载模块版本，要么加载 ES5 版本。

### 手动选择语言

浏览器语言会被自动检测。要使用其他语言，请前往 {% my profile_localization title="**User profile** > **Localization**" %} 并选择一种。它会立即被应用。

<p class='img'>
  <img src='/home-assistant/images/frontend/user-language.png' alt='Screenshot showing the language selector on the user profile page' />
  选择语言
</p>
