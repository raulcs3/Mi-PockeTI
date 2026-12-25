'use strict'
const cases = [
 ['Folder', 'It’s only happening to me. I get “Access denied” on the shared folder. It worked yesterday.', 'folder'],
 ['Email', 'I can’t find a particular email from yesterday.', 'mail'],
 ['Monitor', 'My second monitor is blank.', 'screen']
]
const ask='Ask the caller', check='Technician · Check with permission'
const steps={
 folder:[check,'Can you open the folder directly without using the shortcut?','You already know it worked yesterday and only one person is affected. Check the approved location together in This PC. Leave documents closed.',[['Opens directly','folderOK'],['Access denied','others'],['Asks for a password','identity']]],
 others:[check,'Can they open another folder they have access to on that drive?','Check access only. Leave permissions unchanged and never copy another person’s permissions.',[['Other folders open','owner'],['None open','network'],['Unable to check','owner']]],
 folderOK:[ask,'Can you now open the folder you needed?','You can check without opening a document.',[['Yes, confirmed','done'],['Still failing','owner'],['Not tested yet','pending']]],
 mail:[check,'Is a filter active or is a different folder open?','One email is missing. Have the account owner check the view in private.',[['View corrected','mailOK'],['Still missing','search']]],
 search:[check,'Does a search of the entire mailbox find it?','Ask the caller to expand the search to their whole mailbox and clear date filters. Keep subjects and messages private. Stop if many messages have disappeared.',[['Found in another folder','mailOK'],['Still missing','web'],['Many suddenly missing','risk']]],
 web:[ask,'Can you see it in your company webmail?','Only if they already have authorized access. Never ask for credentials.',[['Only in webmail','local'],['Missing in both','trace']]],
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
