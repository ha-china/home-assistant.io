{% capture name %}{{ include.name | default: page.title }}{% endcapture %}
{% capture domain %}{{ include.domain | default: page.ha_domain }}{% endcapture %}
{% capture title %}{{ include.title | default: page.title }}{% endcapture %}

## 将 {{ title | downcase }} 添加到您的仪表盘

1. 要添加卡片，请按照[从视图添加卡片](/home-assistant/dashboards/cards/#to-add-a-card-from-a-view)中的步骤 1-4 操作。
   - 在步骤 2 中，在**按卡片**选项卡上，选择 {{ title | downcase }}。

2. 添加图片：

   - **上传图片**允许您从用于显示 Home Assistant UI 的系统中选择图像。
   - **本地路径**允许您选择存储在 Home Assistant 上的图像。例如：`/homeassistant/images/lights_view_background_image.jpg`。
     - 要将图像存储在 Home Assistant 上，您需要[配置对文件的访问权限](/home-assistant/common-tasks/os/#configuring-access-to-files)，例如通过 [Samba](/home-assistant/common-tasks/os/#installing-and-using-the-samba-share-app) 或 [Studio Code Server](/home-assistant/common-tasks/os/#installing-and-using-the-studio-code-server-app) 应用（以前称为附加组件）。
   - **web URL** 允许您使用来自网络的图像。例如 `https://www.home-assistant.io/images/frontpage/assist_wake_word.png`.

3. 定义 {{ title | downcase }} 特有的参数。
   - 有关具体设置的说明，请参阅 YAML 配置下的描述。
   - 它们同样适用于 UI。
4. 保存您的更改。
