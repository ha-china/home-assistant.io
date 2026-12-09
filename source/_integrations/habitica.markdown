---
description: 在 Home Assistant 中启用 Habitica 支持的说明
ha_release: 0.78
ha_domain: habitica
related:
  - docs: /integrations/todo
    title: 待办事项列表集成文档
  - docs: /integrations/#to-do-list
    title: 待办事项列表集成列表
  - docs: /dashboards/todo-list/
    title: 待办事项列表卡片
  - url: https://habitica.com/
    title: Habitica
---

**Habitica** {% term integration %}（集成）让您可以在 Home Assistant 中监控来自 [Habitica](https://habitica.com/) 的冒险者进度和属性，并无缝集成您的待办事项、每日任务以及更多内容。

## 关于 Habitica

Habitica 是一款游戏化任务管理器和习惯追踪器，它将您的日常目标和待办事项变成角色扮演游戏，帮助您在赚取奖励和提升角色等级的同时保持积极和高效。

## 如何使用此集成

Habitica 集成让您可以自动化任务管理，例如在电器完成工作时创建待办事项，或使用智能传感器将每日任务标记为完成。您可以在 Home Assistant 仪表盘中可视化任务和属性，或为到期任务创建通知，让您保持条理并紧跟目标。

## Habitica 集成的前提条件

- 要设置 Habitica 集成，您必须首先拥有一个有效的 Habitica 账户。您可以在 [Habitica.com](https://habitica.com/) 注册账户。
- 在 Home Assistant 的设置过程中，您可以在两种登录选项之间进行选择：
  - “Login to Habitica”，允许您使用*用户名*或*电子邮箱*和*密码*登录。
  - “Login to other instances”，需要您的 `User ID` 和 `API Token`。`User ID` 和 `API Token` 可以通过登录您的 Habitica 账户，进入 **Settings** 菜单并选择 **Site Data** 来获取。
  - 此外，您还需要提供您想要连接的 Habitica 实例的 URL；默认 URL 为 `https://habitica.com`，但如果您使用的是其他 Habitica 实例或自托管实例，则可以指定不同的 URL。

{% include integrations/config_flow.md %}

### 登录 Habitica

{% configuration_basic %}
"Email or username":
  description: "用于将 Home Assistant 连接到您的 Habitica 账户的电子邮箱或用户名（区分大小写）"
Password:
  description: "用于将 Home Assistant 连接到 Habitica 的账户密码"
{% endconfiguration_basic %}

### 高级配置

如果您选择“**Login to other instances**”，将会看到以下配置选项：

{% configuration_basic %}
"User ID":
  description: "您的 Habitica 账户的 User ID（*参见[前提条件](#prerequisites-for-habitica-integration)*）"
API Token:
  description: "Habitica 账户的 API Token（*参见[前提条件](#prerequisites-for-habitica-integration)*）"
URL:
  description: "要连接的 Habitica 安装的 URL。默认为 `https://habitica.com`（*参见[前提条件](#prerequisites-for-habitica-integration)*）"
Verify SSL certificate:
  description: 启用 SSL 证书验证以确保安全连接。仅在连接到使用自签名证书的 Habitica 实例时才禁用
{% endconfiguration_basic %}

## 传感器

- **Class**：显示您角色的职业（战士、盗贼、治疗师或法师）。
- **Display name**：显示角色的显示名称。
- **Experience**：显示角色当前的经验值（例如，“144 XP”）。
- **Gold**：显示您的角色拥有的金币数量（例如，“22.29 GP”）。
- **Health**：显示角色当前的生命值（例如，“42 HP”）。
- **Level**：显示角色当前的等级。
- **Mana**：显示您的角色当前的法力值（例如，“61 MP”）。
- **Max. mana**：显示您的角色在当前等级可以拥有的最大法力值（例如，“70 MP”）。
- **Next level**：显示达到下一级所需的经验值（例如，“440 XP”）。
- **Gems**：显示您的 Habitica 角色当前拥有的宝石总数，用于购买物品和自定义。
- **Mystic hourglasses**：显示作为订阅者获得的神秘沙漏数量，可用于兑换过去活动的专属物品。
- **Strength, intelligence, constitution, perception**：显示您角色的属性点（stats）。传感器的属性提供了来自等级、战斗装备、职业装备加成、分配和增益的贡献明细。
- **Eggs**：显示您库存中的蛋的总数。传感器的属性提供了每种蛋的类型和数量的详细列表。
- **Pet food**：显示可用食物的总量。传感器的属性列出了每种食物类型及其数量。喂给您的宠物，它们可能会成长为健壮的坐骑。
- **Saddles**：显示拥有的鞍具数量，用于立即将宠物提升为坐骑。
- **Hatching potions**：显示可用的孵化药水的总数。传感器的属性详细列出了每种药水的类型和数量。将它们倒在蛋上即可孵化宠物。
- **Quest scrolls**：显示您库存中的任务卷轴总数。传感器的属性中提供了每种任务卷轴及其数量的列表。
- **Pending damage**：当天通过完成任务累积的总伤害。任务首领将在当天结束时受到此数量的攻击。
- **Pending quest items**：当天完成任务时找到的任务物品。总数将在当天结束时计入任务目标。
- **Last check-in**：用户上次签到的时间。

## 二进制传感器

- **Pending quest invitation**：表示您是否有等待回复的任务邀请。
  
## 图像

- **Avatar**：显示您角色的当前头像（注意：目前不支持动态头像，将显示为静态图像）。

## 待办事项列表

以下 Habitica 任务可作为 Home Assistant 中的待办事项列表使用。您可以添加、删除、编辑和勾选已完成的任务

- **To-Do's**：显示活动和已完成的待办事项的综合列表。每个待办事项都包含其到期日期（如适用），让您可以无缝地勾选、编辑、删除它们并创建新的待办事项。
- **Dailies**：显示今天或未来需要完成的每日任务。昨天完成的任务在新的一天开始之前仍可以被标记为“yesterdailies”。

## 日历

将创建以下 {% term calendars %}（日历）：

- **To-Do calendar**：列出所有活动待办任务的到期日期。此日历上的每个事件代表一个设置了到期日期的待办事项，便于跟踪即将到来的截止日期并做出相应计划。
- **Dailies calendar**：显示今天已安排且仍然活动的所有每日任务。它还显示为未来日期安排的所有任务，帮助您保持条理并跟踪即将到来的日常事务。如果今天有未完成的任务，日历传感器将处于活动状态，并显示下一个到期的每日任务（如果当天有多个任务到期，则根据排序顺序）。
- **To-Do reminders calendar**：列出与您在 Habitica 中的待办事项相关联的提醒事件，帮助您跟踪特定待办事项的通知预计何时出现。
- **Dailies reminders calendar**：显示与您的 Habitica 每日任务相关联的提醒事件，确保您知道每日任务的通知何时会出现。

## 按钮控件

- **Start my day**：启动 Habitica 中的每日例行操作，包括重置您的每日任务、结算未完成每日任务和任务首领造成的伤害、习惯调整、增益过期，以及根据已完成的每日任务恢复法力。
- **Revive from death**：允许您的角色在 Habitica 中从死亡中复活。复活后，HP 将完全恢复，但您的角色将失去所有金币、1 个等级、所有经验值、1 个属性点和 1 件装备。
- **Buy a health potion**：允许您的角色在 Habitica 中购买生命药水。购买后立即使用，花费 25 GP 恢复 15 HP。
- **Allocate all stat points**：根据之前设置的自动分配方法分配所有未分配的属性点。如果未设置方法，则所有点数将分配给力量（STR）。

## 职业技能按钮控件

如果您已解锁职业系统，则根据您选择的职业，将可以使用施放玩家和队伍技能的按钮控件。有关任务技能，请参见[动作 `habitica.cast_skill`](#action-cast-skill)

### 法师

- **Ethereal surge**：您牺牲法力，使队伍中除其他法师外的其他成员获得 MP。（基于：INT）
- **Earthquake**：您的精神力量震撼大地，并为您的队伍增加智力增益。（基于：未增益的 INT）
- **Chilling frost**：施放一次，冰冻您所有的连续记录，使它们明天不会重置为零。

### 战士

- **Defensive stance**：您低身蹲伏，获得体质增益。（基于：未增益的 CON）
- **Valorous presence**：您的英勇为整个队伍增加力量增益。（基于：未增益的 STR）
- **Intimidating gaze**：您凶狠的凝视为整个队伍增加体质增益。（基于：未增益的 CON）

### 盗贼

- **Tools of the trade**：您的狡猾天赋为整个队伍增加感知增益。（基于：未增益的 PER）
- **Stealth**：每施放一次，您的一些未完成的每日任务今晚将不会造成伤害。它们的连续记录和颜色不会改变。（基于：PER）

### 治疗师

- **Healing light**：闪耀的光芒恢复您的生命值。（基于：CON 和 INT）
- **Searing brightness**：一阵光芒使您的任务变得更蓝/更不红。（基于：INT）
- **Protective aura**：您通过为队伍增加体质增益来保护他们。（基于：未增益的 CON）
- **Blessing**：您的安抚法术恢复整个队伍的生命值。（基于：CON 和 INT）

## 开关控件

- **Rest in the Inn**：启用后，允许您的角色在 Habitica 的旅店休息，暂停每日任务和任务首领造成的伤害。

## 通知器

- **Party chat**：向您的队伍群聊发送消息。
- **Private message**：向单个队伍成员发送私信。会为您的队伍的每个成员创建一个单独的 notify 实体。

## 队伍

如果您是某个队伍的成员，该集成会创建一个包含这些实体的设备。

- **Boss health**：任务首领的总生命值。
- **Boss health remaining**：任务首领的剩余生命值。
- **Collected quest items**：显示收集的物品总数。属性包括每种所需物品类型的明细，同时显示已收集和所需的数量。
- **Group leader**：您队伍队长的用户名。
- **Member count**：您队伍当前的成员数量。
- **Quest**：显示您的队伍当前正在进行的任务名称。
- **Quest boss**：您的队伍当前正在对抗的敌人的名称和图像。
- **Boss rage**：当任务参与者未完成每日任务时累积的怒气。
- **Boss rage limit break**：任务首领可以拥有的最大怒气。一旦达到此上限，首领将释放其怒气技能。

{% note %}

某些实体仅在您处于首领任务或收集任务时才可用。

{% endnote %}

### 关注您的队友

您可以将队伍成员添加到 Home Assistant，以便关注队友的生命值和其他关键属性。要添加队伍成员，请前往 {% my integration domain="habitica" title="**Settings** > **Devices & services** > **Habitica**" %} 并选择 **{% icon "mdi:plus" %} Add party member**。

当您添加某人时，Home Assistant 会创建一个包含以下实体的新条目：

- **Sensors**：职业、显示名称、生命值、法力值、最大法力值、经验值、下一级、力量、智力、体质和感知。
- **Image**：头像

有关这些实体的详细信息，请参见上文 [**Sensors**](#sensors) 和 [**Image**](#image) 下的描述。

{% include integrations/actions.md %}

## 自动化

通过这些 Habitica 自动化示例开始使用，每个示例都配有即用型蓝图！

### 自动接受任务邀请

自动接受来自您的 Habitica 队伍的任务邀请，并创建持久通知，在任务成功接受时通知您。

{% my blueprint_import badge blueprint_url="https://community.home-assistant.io/t/habitica-auto-accept-quest-invitation/791002" %}

{% details "Example YAML configuration" %}

```yaml
triggers:
  - trigger: state
    entity_id: binary_sensor.habitica_pending_quest_invitation
    from: "off"
    to: "on"
actions:
  - action: habitica.accept_quest
    data:
      config_entry: config_entry_id
    response_variable: action_response
  - action: notify.persistent_notification
    data:
      title: You have been invited to a quest!
      message: >-
        ![{{action_response["key"]}}](https://habitica-assets.s3.amazonaws.com/mobileApp/images/inventory_quest_scroll_{{action_response["key"]}}.png)

        The invitation has been accepted, and the quest {% if
        action_response["active"] %}has already started{% else %}is waiting
        for other party members to join{% endif %}.
```

{% enddetails %}

{% note %}
创建自动化时，请注意[速率限制](#known-limitations)。频繁的触发器或多个并发自动化可能会很快超过允许的请求数量。
{% endnote %}

### 创建“Empty the dishwasher”待办事项

当洗碗机完成其工作周期时，自动创建一个 Habitica 待办事项。

{% my blueprint_import badge blueprint_url="https://community.home-assistant.io/t/habitica-create-to-do-when-dishwasher-finishes-its-cycle/786625" %}

{% details "Example YAML configuration" %}

```yaml
triggers:
  - trigger: state
    entity_id: sensor.dishwasher
    from: "on"
    to: "off"

actions:
  - action: todo.add_item
    data:
      item: "Empty the dishwasher 🥣🍽️"
      due_date: "{{now().date()}}"
      description: "Empty the clean dishes from the dishwasher and load any dirty dishes that are waiting."
    target:
      entity_id: todo.habitica_to_dos
```

{% enddetails %}

### 完成 Habitica 每日任务列表中的刷牙任务

当检测到您使用牙刷时，自动将您早晨和晚上的刷牙每日任务标记为完成。

{% my blueprint_import badge blueprint_url="https://community.home-assistant.io/t/habitica-complete-toothbrushing-tasks-on-your-habitica-dailies-list/786631" %}

{% details "Example YAML configuration" %}

```yaml
triggers:
  - trigger: state
    entity_id: sensor.oralb_toothbrush_state
    to: "running"
    for:
      hours: 0
      minutes: 0
      seconds: 10 # Time delay for debouncing to avoid false triggers
actions:
  - choose:
      - conditions:
          - condition: time
            after: "05:00:00"
            before: "12:00:00"
        sequence:
          - action: todo.update_item
            data:
              item: "Brush your teeth in the morning 🪥"
              status: completed
            target:
              entity_id: todo.habitica_dailies
      - conditions: 
          - condition: time
            after: "18:00:00"
            before: "23:59:00"
        sequence:
          - action: todo.update_item
            data:
              item: "Brush your teeth before bed 🪥"
              status: completed
            target:
              entity_id: todo.habitica_dailies
```

{% enddetails %}

## 数据更新

此集成每 60 秒与 Habitica 同步一次，以保持您自己的数据为最新。
队伍数据（包括您添加为子条目的任何队伍成员）每 15 分钟刷新一次。

## 已知限制

Habitica 对第三方应用程序实施每分钟 30 个请求的速率限制，该限制共同适用于您使用的所有工具和集成。

此集成执行以下请求：

- 每次数据更新 3 个请求（每 60 秒）。
- 每个动作 1 个请求，例如执行技能或与待办事项和每日任务交互。
- 动作后 5 秒额外 1 个请求，以将数据与 Habitica 同步。

请牢记这些限制，以避免超出 Habitica 的请求配额。我们正在努力优化集成并减少其发出的请求数量。

## 故障排除

Habitica 集成依赖有效的互联网连接来与 **Habitica** 通信。如果遇到问题，请验证您的网络连接是否稳定。此外，Habitica 服务本身可能会出现停机，无论是意外的还是由于计划内的维护。在这充满不确定性和挑战的艰难时刻，当命运考验您的决心时，请从社区维护的 Habitica wiki 上的 [Habitica Outage Instructions](https://habitica.fandom.com/wiki/Outage_Instructions) 寻求指引——这是曾经历过此类考验的冒险者们分享的智慧。

无论如何，在报告问题时，请启用[调试日志记录](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启集成，并在问题再次出现时立即停止调试日志记录（*调试日志文件将自动开始下载*）。此外，如果仍然可行，请同时下载[诊断](/home-assistant/integrations/diagnostics)数据。如果您已收集调试日志和诊断数据，请在问题报告中一并提供。

## 移除集成

可以按照以下步骤移除此集成：

{% include integrations/remove_device_service.md %}
