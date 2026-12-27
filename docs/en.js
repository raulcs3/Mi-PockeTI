'use strict'
const cases = [
 ['Can’t save', 'I can open the quote in the shared folder, but I get a warning when I try to save my changes.', 'save'],
 ['ZIP error', 'A supplier sent the price list in a ZIP file. I get an error when I click Extract All.', 'zip'],
 ['Folder access', 'I could open the billing folder yesterday. Today I get “Access denied” but my colleague still has access.', 'folder'],
 ['Missing email', 'I read a customer’s order yesterday and now I can’t find that email in Outlook.', 'mail'],
 ['Second monitor', 'I plugged my laptop back in at my desk and the second screen stays blank.', 'screen']
]
const ask='Ask the caller', check='Technician · Check with permission'
const steps={
 folder:[check,'Can you open the folder directly without using the shortcut?','You already know it worked yesterday and only one person is affected. Check the approved location together in This PC. Leave documents closed.',[['Opens directly','folderOK'],['Access denied','others'],['Asks for a password','identity']]],
 others:[check,'Can they open another folder they have access to on that drive?','Check access only. Leave permissions unchanged and never copy another person’s permissions.',[['Other folders open','owner'],['None open','network'],['Unable to check','owner']]],
 folderOK:[ask,'Can you now open the folder you needed?','You can check without opening a document.',[['Yes, confirmed','done'],['Still failing','owner'],['Not tested yet','pending']]],
 mail:[check,'Is a filter active or is a different folder open?','One email is missing. Have the account owner check the view in private.',[['View corrected','mailOK'],['Still missing','search']]],
 search:[check,'Does a search of the entire mailbox find it?','Ask the caller to expand the search to their whole mailbox and clear date filters. Keep subjects and messages private. Stop if many messages have disappeared.',[['Found in another folder','mailOK'],['Still missing','web'],['Many suddenly missing','risk']]],
 web:[ask,'Can you see it in your company webmail?','Only if they already have authorized access. Never ask for credentials.',[['Only in webmail','mailScope'],['Missing in both','trace']]],
 mailOK:[ask,'Have you found the email you needed?','Confirm that the caller can finish their task.',[['Yes, confirmed','done'],['Not yet','pending']]],
 screen:[ask,'Can you see your desktop on either screen or are both blank?','Find out whether only the extra monitor is affected.',[['One works','mode'],['Both show the same thing','mode'],['Both are blank','device']]],
 mode:[check,'Are both screens listed under Settings → System → Display?','For a private office workstation with two displays. If the caller wants more desktop space, they can choose Extend with Windows + P with permission.',[['Extend selected','screenOK'],['One display missing','detect'],['No permission','pending']]],
 detect:[check,'Can Windows detect the missing display?','For ordinary office screens, open Multiple displays and select Detect. Leave clinical equipment and public displays unchanged.',[['Now visible','screenOK'],['Still blank','device'],['Clinical monitor','clinical']]],
 screenOK:[ask,'Can you use both screens the way you need to?','Ask the person at the workstation to confirm the result.',[['Yes, confirmed','done'],['Still failing','device'],['Not tested yet','pending']]],
 done:['Resolved','The caller confirmed the fix.','In the full application, this solution is available as a reference for a similar call.'],
 pending:['Pending','Save the checks completed so far.','Permission or confirmation is still pending. Leave the case open so the next person can pick up where you left off.'],
 owner:['Escalate · Access','Request an access review from the folder owner.','Note whether other folders open and that this one worked yesterday. Leave permissions unchanged.'],
 identity:['Escalate · Identity','Pause sign-in attempts.','Report the credential prompt. Never ask for passwords or codes.'],
 network:['Next check','Determine the scope of the connection problem.','The full guide asks if the caller is working on site or remotely. Access is still unresolved.'],
 risk:['Stop and report','Report the sudden loss of messages.','Preserve the current state. Avoid restoring or deleting anything.'],
 local:['Escalate · Email','The email is only visible in webmail.','The caller can use webmail for now. Keep the desktop issue open.'],
 trace:['Escalate · Email','Request a delivery check.','Report that both locations were checked. Whether the message was deleted is unknown.'],
 device:['Escalate · Hardware','Request a workstation check.','Report which screens work and what Windows detected.'],
 clinical:['Escalate · Clinical equipment','Contact the person responsible for the equipment.','Leave clinical display settings unchanged.']
}

Object.assign(steps,{
 save:[ask,'What message do you see when you try to save?','The folder opens, so we already know you can read it. Keep the document open and leave out names and personal information.',[['Access denied','where'],['Name or path too long','short'],['Someone else is using it','busy'],['I could lose changes','protect']]],
 where:[check,'Does the error affect the whole folder or just one file?','Use existing observations. Check the destination in Save As without saving or changing permissions.',[['The destination was wrong','saveOK'],['Just one file','busy'],['The whole folder','rights']]],
 busy:[ask,'Does the message say someone else has the document open?','Let the owner finish and save their work. Never force the application to close or delete lock files.',[['They finished and I can edit','saveOK'],['They are still working','pending'],['I only have read access','rights']]],
 short:[check,'Is it a new document that can have a shorter name?','Only for an approved, personally owned file with no dependencies. Keep the extension and the approved destination. Let the caller save once under an unused name.',[['Saved in the same folder','saveOK'],['Only a temporary copy works','pending'],['There are dependencies or restrictions','rights']]],
 saveOK:[ask,'Did it save in the correct folder without losing changes?','Confirm the original task. Do not repeat a save that already went through.',[['Yes, it is saved','done'],['I only have a temporary copy','pending'],['It still fails','rights']]],
 protect:['Protect work','Keep the document open.','Do not overwrite, move or delete files. Ask for help preserving changes through the approved channel.'],
 rights:['Escalate · Access','Ask the folder owner to review access.','Mention that the folder opens and describe the save error. Never change permissions or copy them from another person.'],
 mailScope:[check,'Does the message appear in the right mailbox without search filters?','Review date and attachment filters. If it is in an approved shared mailbox or archive, have the caller search there privately.',[['Found in Outlook','mailOK'],['Only in webmail','local'],['Several messages disappeared','risk']]],
 zip:[ask,'Were you expecting the file and could you verify its source?','Check through a trusted channel without opening the contents.',[['Yes, verified','zipNotice'],['I cannot verify it','stop']]],
 zipNotice:[ask,'What warning appears when you extract the ZIP?','Only ask about the kind of warning. Never request passwords or open unknown files.',[['The path is too long','zipShort'],['The archive is damaged','zipOrigin'],['Security warning','stop']]],
 zipOrigin:[check,'Does its size match the original file?','Check Properties. Incomplete downloads may keep the ZIP extension. If approved, use a complete copy from the official portal. Never upload the file elsewhere.',[['Full copy verified','zipShort'],['The original also fails','fileOwner'],['Unable to check','pending']]],
 zipShort:[check,'Can you extract it to a new folder with a shorter path?','With permission and sufficient space, choose Extract All and an empty folder in the approved destination. Do not run or overwrite any files.',[['Extraction worked','zipOK'],['Only another location works','pending'],['It still fails','fileOwner'],['Security warning','stop']]],
 zipOK:[ask,'Could you extract the archive where you needed it?','You can check the extraction without opening the documents.',[['Yes, confirmed','done'],['Not yet','pending']]],
 stop:['Stop and report','Leave the file alone.','Notify security through the official channel. Do not open or forward the contents.'],
 fileOwner:['Escalate · File','Ask the owner to check the source copy.','Record the warning and checks performed. Do not share the file.']
})
