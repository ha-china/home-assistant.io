---
title: "别名 - 实体、区域和楼层"
related:
  - docs: /docs/organizing/areas/
    title: 区域
  - docs: /docs/organizing/floors/
    title: 楼层
  - docs: /voice_control/custom_sentences/
    title: Assist - 自定义句子
---

Assist 会使用您的实体、区域和楼层的名称，以及您配置的任何别名。
如果您设置了 Google Home 或 Amazon Alexa，它们会使用实体的第一个别名作为其名称。
Google Home 还会将其他别名作为备选名称。

当您用多个名称称呼同一个设备，或者同时使用多种语言的语音助手时，这些别名会非常有用。

## 为实体添加别名

1. 打开该实体的对话框。
   - 例如，在仪表盘上选择该实体。或者前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %} 并选择该实体。
2. 在对话框的右上角，选择 **Settings** {% icon "mdi:cog-outline" %}。
3. 选择 **Voice assistants**。
   ![实体设置界面的截图，其中 Voice assistants 条目列出了该实体的别名](/home-assistant/images/assist/assist_aliases_02.png)
4. 在 **Aliases** 下，选择 **Add alias**，并输入别名。
   - 要添加更多别名，请重复此步骤。
   - 结果：当您离开该输入框时，Home Assistant 会保存该别名。
   ![实体语音助手设置界面的截图，Aliases 列表中有三个别名](/home-assistant/images/assist/assist_aliases.png)

如果该实体已经暴露给某个语音助手，您也可以从 **Expose** 标签页开始。前往 {% my voice_assistants title="**Settings** > **Voice assistants**" %}。在 **Expose** 标签页上，选择该实体。会打开相同的设置界面，其中包含 **Aliases** 列表。

### 默认名称和别名的顺序

**Aliases** 列表以实体的默认名称开头，例如 `Coffee machine Power`。
当旁边的开关打开时，默认名称会被用作第一个别名。

对于某些语音助手来说，顺序很重要：

- Assist 平等地使用所有别名。
- Google Home 使用第一个别名作为主要名称，其他别名作为备选。
- Amazon Alexa 只使用第一个别名。

重命名实体、其设备或其区域不会改变您添加的别名。只有列表中的默认名称会跟随新名称。

### 为语音助手使用不同的名称

语音助手不必使用 Home Assistant 显示的名称。例如，您可能希望 Amazon Alexa 将某个设备称为 `Kitchen light`，而 Home Assistant 将其显示为 `Ceiling light`。

1. [添加您想要的名称作为该实体的别名](#adding-an-alias-of-an-entity)。
2. 在 **Aliases** 列表中，关闭默认名称旁边的开关。
3. 将您的别名拖到列表顶部。
   - 结果：使用第一个别名的语音助手（例如 Amazon Alexa）现在会将您的别名用作该实体的名称。

## 为区域添加别名

1. 要为区域添加别名，请前往 **Settings** > **Areas, labels & zones**。
2. 在您感兴趣的区域卡片上，选择铅笔按钮。
3. 选择 **Add alias**，并输入您想为该区域使用的别名。
4. **Save** 您的更改。

## 为楼层添加别名

1. 要为楼层添加别名，请前往 **Settings** > **Areas, labels & zones**。
2. 在您感兴趣的楼层旁边，选择三个点 {% icon "mdi:dots-vertical" %}，然后选择 **Edit floor**。
3. 选择 **Add alias**，并输入您想为该楼层使用的别名。
4. **Save** 您的更改。


### 已分配区域的实体的无区域别名

Assist 可以从您正在对话的卫星设备推断出区域，也可以从您的句子中获取区域。
因此实体名称不需要包含区域，如[命名建议](/home-assistant/docs/configuration/customizing-entities/#recommendations-on-entity-naming-and-related-elements)中所述。
如果实体名称包含区域，例如 `Living room lamp`，请添加一个简化的别名，例如 `Lamp`。
这样您就可以说“打开客厅的灯”，或者当您在与客厅中的卫星设备对话时，直接说“打开灯”。

如果您还有一个卧室灯，也不用担心。您同样可以为它添加别名 Lamp，因为它只会在与区域名称（客厅或卧室）结合使用时才会被匹配。

## 当名称同时描述一种设备类型时

如果实体的名称同时描述了一种设备类型，例如 `Light` 或 `Fan`，Assist 会首先控制您的句子所指向的区域中匹配的实体。只有当该实体位于该区域中，或者该区域没有匹配的实体时，它才会使用具有该名称的实体。

例如，如果厨房里的一盏灯被称为 `Light`，“打开灯”可能指那盏灯，也可能指某个区域中的灯。

为了确定您的句子指向哪个区域，Assist 会按以下顺序检查：

- 如果您说出了某个区域或楼层，Assist 会使用该区域或楼层。
- 如果没有，Assist 会使用您正在对话的语音卫星设备所在的区域。
- 如果没有可用的区域，例如语音卫星设备没有分配区域，Assist 会使用名称匹配的实体。

如果实体本身没有区域，Assist 会使用其设备所在的区域。如果两者都没有区域，Assist 会将该实体视为位于其他区域。

例如，您在厨房有一盏名为 `Light` 的灯，在卧室还有其他灯。您在与卧室中的语音卫星设备对话：

- “打开灯”会打开卧室的灯，而不是厨房里名为 `Light` 的那盏灯。
- “打开厨房的灯”会打开厨房里名为 `Light` 的那盏灯。
- 如果卧室没有灯，“打开灯”会打开厨房里名为 `Light` 的那盏灯。
- 如果厨房在楼下楼层，“打开楼下的灯”会打开厨房里名为 `Light` 的那盏灯。如果名为 `Light` 的灯在楼上，同一句话则会打开楼下的灯。

要能够从任何地方控制某个实体，请给它起一个不描述设备类型的名称或别名，例如 `Desk lamp`。Assist 总是会使用具有此类名称的实体。

这仅适用于内置句子。您自己的[自定义句子](/home-assistant/voice_control/custom_sentences/)不受影响。
