#!/bin/bash
# Voicebox 汉化脚本
# 自动替换前端代码中的英文文本为中文

cd "$(dirname "$0")"

# 定义替换规则
declare -A replacements=(
    # 通用按钮
    ["\"Save\""]="\"保存\""
    ["\"Cancel\""]="\"取消\""
    ["\"Delete\""]="\"删除\""
    ["\"Edit\""]="\"编辑\""
    ["\"Create\""]="\"创建\""
    ["\"Import\""]="\"导入\""
    ["\"Export\""]="\"导出\""
    ["\"Reset\""]="\"重置\""
    ["\"Apply\""]="\"应用\""
    ["\"Retry\""]="\"重试\""
    ["\"Close\""]="\"关闭\""
    ["\"Confirm\""]="\"确认\""
    ["\"Download\""]="\"下载\""
    ["\"Upload\""]="\"上传\""
    ["\"Play\""]="\"播放\""
    ["\"Stop\""]="\"停止\""
    ["\"Record\""]="\"录制\""
    
    # 通用状态
    ["\"Loading...\""]="\"加载中...\""
    ["\"Error\""]="\"错误\""
    ["\"Success\""]="\"成功\""
    ["\"Warning\""]="\"警告\""
    ["\"On\""]="\"开\""
    ["\"Off\""]="\"关\""
    
    # 设置相关
    ["\"Settings\""]="\"设置\""
    ["\"General\""]="\"通用\""
    ["\"Generation\""]="\"生成\""
    ["\"Logs\""]="\"日志\""
    ["\"Changelog\""]="\"更新日志\""
    ["\"About\""]="\"关于\""
    ["\"Theme\""]="\"主题\""
    ["\"Language\""]="\"语言\""
    
    # 声音相关
    ["\"Voices\""]="\"声音\""
    ["\"Voice\""]="\"声音\""
    ["\"Profiles\""]="\"配置文件\""
    ["\"Profile\""]="\"配置文件\""
    
    # 生成相关
    ["\"Generate\""]="\"生成\""
    ["\"Generating...\""]="\"生成中...\""
    ["\"Generate Speech\""]="\"生成语音\""
    ["\"Enter text\""]="\"输入文本\""
    
    # 效果相关
    ["\"Effects\""]="\"效果\""
    ["\"Presets\""]="\"预设\""
    
    # 故事相关
    ["\"Stories\""]="\"故事\""
    ["\"Story\""]="\"故事\""
    
    # 模型相关
    ["\"Models\""]="\"模型\""
    ["\"Model\""]="\"模型\""
    
    # API
    ["\"API\""]="\"API\""
    ["\"Documentation\""]="\"文档\""
)

# 遍历所有 tsx 文件
echo "开始汉化 Voicebox..."
find ../app/src -name "*.tsx" -type f | while read -r file; do
    for eng in "${!replacements[@]}"; do
        chn="${replacements[$eng]}"
        # 使用 perl 进行替换（更可靠）
        perl -pi -e "s/$eng/$chn/g" "$file" 2>/dev/null
    done
done

echo "汉化完成！"
echo "请检查修改后的文件。"
