---
description: 在 Home Assistant 中设置 Steam 的说明。
ha_release: 0.14
ha_domain: steam_online
---

**Steam** {% term integration %} 集成（integration）可用于跟踪公开的 [Steam](https://steamcommunity.com) 账户的在线状态。

{% include integrations/config_flow.md %}

{% important %}
Steam 有一个好友列表隐私功能，会干扰轻松添加用于跟踪好友动态的传感器。在初始设置时将好友列表设为“公开”，可以让集成看到这些好友，从而方便添加。**无需**一直保持好友列表为公开。

前往你的个人资料，选择“编辑个人资料”、“隐私设置”。
{% endimportant %}

<p class='img'>
  <img src='/home-assistant/images/screenshots/steam_privacy_settings.png' />
</p>

## 设置

你需要一个[免费的 API 密钥](https://steamcommunity.com/dev/apikey)才能使用该平台。域名似乎没有任何影响，但建议将其设置为你的 Home Assistant 域名。如果你希望避免使用 Steam 官方移动应用（因为创建 API 密钥需要 Steam Guard 移动验证器），你可以先在应用中临时启用 Steam Guard，创建 API 密钥，然后再注销 Steam Guard。新创建的 API 密钥将继续有效。

要查找账户的 64 位 SteamID：

1. 打开 Steam。
2. 打开以你的用户名标注的下拉菜单。
3. 选择**账户详情**。
   - 你的 **Steam ID** 会显示在 **Your-Account-Name Account** 标签的正下方。

## 支持的功能

**Steam** 集成提供以下实体（entity）。

### 传感器

- **主传感器**
  - **名称**：该账户的 Steam 个人资料名称。
  - **描述**：表示该账户当前的在线状态。
  - **可用状态**：
    - 在线
    - 离线
    - 离开
    - 忙碌
    - 小憩
    - 寻找游戏
    - 寻找交易
  - **属性**：
    - **账户创建时间**：Steam 账户创建的日期和时间。
    - **真实姓名**：用户的真实姓名（如果其 Steam 个人资料中提供了）。

- **最后在线时间**
  - **描述**：Steam 用户最后一次在线的日期和时间。

- **等级**
  - **描述**：用户当前的 Steam 等级。

- **正在游玩**
  - **描述**：用户当前正在游玩的游戏名称。
  - **属性**：
    - **Steam App ID**：当前游玩游戏的 Steam App ID。

### 图片

图片实体提供 Steam 账户的头像图片，或该账户当前正在游玩的游戏的相关图片。与游戏相关的图片实体仅在该游戏正在游玩时可用。

- **应用图标**
  - **描述**：游戏的应用程序图标。
  - **图片尺寸**：32 × 32 像素。
  - **备注**：该实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

- **头像**
  - **描述**：Steam 用户的个人资料头像。
  - **图片尺寸**：184 × 184 像素。
  - **备注**：该实体默认禁用。

- **页眉胶囊图**
  - **描述**：游戏在其 Steam 商店页面上显示的页眉图片。
  - **图片尺寸**：460 × 215 像素。

- **库胶囊图**
  - **描述**：游戏在 Steam 库中使用的竖版库图片。
  - **图片尺寸**：600 × 900 像素。

- **库主视觉胶囊图**
  - **描述**：游戏在 Steam 库页面顶部显示的宽幅主视觉图片。
  - **图片尺寸**：1920 × 620 像素。

- **库标志**
  - **描述**：显示在库主视觉图片上方的透明标志。
  - **图片尺寸**：因游戏而异。

- **主胶囊图**
  - **描述**：游戏在 Steam 商店各处使用的主胶囊图片。
  - **图片尺寸**：616 × 353 像素。

- **页面背景**
  - **描述**：游戏 Steam 商店页面使用的背景图片。
  - **图片尺寸**：1438 × 810 像素。

- **小胶囊图**
  - **描述**：游戏在列表和搜索结果中使用的小胶囊图片。
  - **图片尺寸**：231 × 87 像素。
  - **备注**：该实体默认禁用。

- **竖版胶囊图**
  - **描述**：游戏的竖版商店胶囊图片。
  - **图片尺寸**：374 × 448 像素或 748 × 896 像素。

## 示例

例如，如果你想将这些账户添加到一个分组中，你需要使用：

```yaml
# Example configuration.yaml entry
group:
  steam:
    name: Steam
    entities:
      - sensor.steam_account1
      - sensor.steam_account2
```
