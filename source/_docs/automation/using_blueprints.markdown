---
title: "使用自动化蓝图"
description: "蓝图（Blueprint）是 Home Assistant 社区分享的现成自动化。安装一个蓝图，只需填写几个字段即可创建自己的自动化，无需 YAML。"
---

蓝图是向 Home Assistant 添加自动化的最简单方式。它们是 Home Assistant 社区分享的现成自动化：别人已经完成了思考和编写，你只需接入自己的设备即可。

你几乎可以找到任何常见用例的蓝图，从“检测到移动时打开灯”到“每天早上 7 点播报天气”，再到“洗衣完成后通知我”。你只需安装一次蓝图，就可以随意多次使用，每次使用不同的设备和设置。

## 查找新蓝图

Home Assistant 社区论坛有一个 Blueprints Exchange（蓝图交流）分类，人们在那里分享他们的蓝图。

[访问 Blueprints Exchange][blueprint-forums]

[blueprint-forums]: /get-blueprints

<a id="importing-blueprints"></a>

## 导入蓝图

Home Assistant 可以从 Home Assistant 论坛、GitHub、GitHub gists 以及 Home Assistant 网站导入蓝图。你也可以从其他网址导入蓝图。在这种情况下，Home Assistant 会要求你只有在信任该来源时才继续。

1. 要导入蓝图，首先[找到一个你想导入的蓝图][blueprint-forums]。
   - 如果你只是想练习导入，可以使用这个地址：

      ```text
      https://github.com/home-assistant/core/blob/dev/homeassistant/components/automation/blueprints/motion_light.yaml
      ```

2. 前往 {% my blueprints title="**设置** > **自动化与场景** > **蓝图**" %}。
3. 在右下角，选择 {% my blueprint_import blueprint_url="https://github.com/home-assistant/core/blob/dev/homeassistant/components/automation/blueprints/motion_light.yaml" title="**导入蓝图**" %}。
   - 结果：会弹出一个对话框，要求输入**蓝图地址**。
4. 输入地址并选择**预览**。
   - 如果你使用了本页面上的**导入蓝图**链接，练习地址已经自动填好。
   - 结果：对话框会显示蓝图的预览。
5. 要完成导入，选择**导入蓝图**。
   - 如果你已经拥有此蓝图，按钮会变为**覆盖蓝图**。导入它会替换你当前的版本。

现在该蓝图就可以用于创建自动化了。

## 从蓝图创建自动化

基于蓝图的自动化需要进行配置。需要配置的内容因蓝图而异。

Home Assistant 自带几个蓝图，例如**移动感应灯**和**地理区域通知**，因此你可以在导入蓝图之前先尝试一下。

1. 要基于蓝图创建你的第一个自动化，请前往 {% my blueprints title="**设置** > **自动化与场景** > **蓝图**" %}。
2. 选择你想使用的自动化蓝图。
   - **类型**列显示哪些蓝图是用于自动化的。
   - 结果：自动化编辑器会打开，并已选中该蓝图。
3. 填写蓝图的各个字段。
4. 选择**保存**。
   - 如果该自动化还没有名称，请输入**名称**并再次选择**保存**。

完成！之后要更改设置，请前往 {% my automations title="**设置** > **自动化与场景**" %} 并打开该自动化。

<a id="editing-an-imported-blueprint"></a>

## 接管蓝图自动化

要更改的内容超出蓝图字段所允许的范围时，可以接管使用该蓝图的自动化。Home Assistant 随后会将该自动化转换为普通自动化，你可以随意修改。蓝图本身不会改变，其他使用该蓝图的自动化仍会继续使用它。

你也可以在创建自动化的过程中、保存之前就进行接管。

要接管蓝图自动化，请按照以下步骤操作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %} 并打开使用该蓝图的自动化。
2. 选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**接管**。
   - 结果：编辑器会显示该自动化作为普通自动化的预览。
   - 对于无法在 UI 中编辑的自动化，**接管**选项不可用，例如未存储在 `automations.yaml` 中或没有 ID 的自动化。
3. 要接管，选择**是**，然后选择**保存**。
   - 你无法将自动化转换回蓝图自动化。
   - 要继续使用蓝图，请选择**否**。

## 重新导入蓝图

社区创建的蓝图可能会经历多次修订。例如，社区提供了反馈，作者添加了新功能。

获取这些更改的最快方法是重新导入蓝图。这会覆盖你当前拥有的蓝图。

{% caution %}

**在执行此操作之前**：如果重新导入的蓝图不兼容，可能会破坏你的自动化。

- 在这种情况下，你需要手动调整你的自动化。

{% endcaution%}

1. 前往 {% my blueprints title="**设置** > **自动化与场景** > **蓝图**" %}。
2. 在你想重新导入的蓝图上，选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**重新导入蓝图**。
   - 你只能重新导入具有来源地址的蓝图。你导入的蓝图有来源地址，Home Assistant 自带的蓝图也有。对于没有来源地址的蓝图，菜单会显示**无法重新导入蓝图：无来源 URL**。
3. 要确认，选择**重新导入**。

## 在 YAML 中更新已导入的蓝图

如果你不想[重新导入蓝图](#re-importing-a-blueprint)，可以编辑其 {% term YAML %} 内容以保持更新：

1. 前往蓝图目录（`blueprints/automation/`）。该目录的位置取决于安装类型。这与查找 [`configuration.yaml`](/home-assistant/docs/configuration/#editing-configurationyaml) 的方式类似。
2. 接下来，找到要更新的蓝图。蓝图的路径名称由以下部分组成：
   - 创建该蓝图的用户的用户名。名称取决于蓝图的来源：论坛或 GitHub。
   - {% term YAML %} 文件的名称。对于论坛，它是 URL 中主题的标题。对于 GitHub，它是 YAML 文件的名称。
3. 用你的编辑器打开 YAML 文件并更新其内容。
4. 重新加载自动化以使更改生效。

新的更改也会应用到你的现有自动化。

## 删除蓝图

如果你不再需要某个蓝图，可以将其删除。你无法删除正被自动化或脚本使用的蓝图。请先移除这些自动化和脚本，或者[接管](#taking-control-of-a-blueprint-automation)它们。

1. 前往 {% my blueprints title="**设置** > **自动化与场景** > **蓝图**" %}。
2. 在你想删除的蓝图上，选择**溢出菜单** {% icon "mdi:dots-vertical" %}，然后选择**删除蓝图**。
3. 要确认，选择**删除**。

要一次删除多个蓝图：

1. 前往 {% my blueprints title="**设置** > **自动化与场景** > **蓝图**" %}。
2. 选择 {% icon "mdi:format-list-checks" %} **进入选择模式**按钮。
3. 选择你想删除的蓝图。
4. 在列表顶部的栏中，选择**删除**，然后确认。
   - Home Assistant 会先检查哪些蓝图正在使用中。检查完成后，**删除**选项才可用。
   - 结果：所选的未使用中的蓝图将被永久删除。
   - 正在使用中的蓝图会被跳过。对话框会告诉你有多少个可以删除。如果没有可以删除的，则不会删除任何蓝图。

## 创建你自己的蓝图

使用蓝图既方便又简单，但如果你能创建出我们社区确实需要的那一个缺失的蓝图呢？

通过[阅读我们关于创建蓝图的教程](/home-assistant/docs/blueprint/tutorial/)了解更多关于蓝图的信息。

## 排查自动化缺失问题

如果你看不到你的自动化，请参阅[我的自动化未出现在 UI 中](/home-assistant/docs/automation/troubleshooting/#my-automation-doesnt-appear-in-the-ui)。
