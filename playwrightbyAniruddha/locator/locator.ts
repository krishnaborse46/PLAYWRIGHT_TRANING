
/**
 * 
 * xpath 
https://selectorshub.com/xpath-practice-page/
* //div[@class="dropbtn"]
//div[@class="dropdown"]/button
//div[@class="dropdown"]/button[@class='dropbtn']
 * //div[@class="dropdown"]//button

CSS are consitent and faster as compere to xpath 

1)parent to chlid find this 

2)child to parent and find ancestos
child to parent //<html tab >[]//parent::paret tag 
chind to ancestor <xpath child>//accenstor::<html tag toancestor> 

3)traversibng between siblings 
following sibling -top to bottom
preceding sibling- bottom to top 

//tr[@class="usr_acn"]/following-sibling::tr[@class='plan rit']//td/a[text()='Joe.Root']

emaild id =//div[@class='userform']//input[@title='Email']

child to parent 
//table[@id="resultTable"]//*[text()='Employee Name']//parent::th
//table[@id="resultTable"]//*[text()='Employee Name']//ancestor::table/tbody/tr/td

following sibling --top too bottom 
//input[@name='company']//following-sibling::input[@name='mobile number']

//find the ENable table in table 
//a[text()='Garry.White']//parent::td//following-sibling::td[text()='Enabled']

Preceding sibling -bottom to top 

//td[text()='Garry White']//preceding-sibling::td[text()='ESS']

//text()
//th//a[text()='Status'] 
contains
//input[contains(@id,'shub')]
//buton[contains(text(),'Checkout')]

and 
//input[@class='nameFld' and @placeholder='First Enter name']

OR 

CSS

1.class : . for representation  .selectors-input.jsSelector    replace space with dot 
2.id : #    #pass
attribute[name=company]
3.partial value -starts with 
[placeholder^='First']
[placeholder$='name']

4.Parent to child -only no other thing child to prarent 
.userform #shub68 

5(move to immediate sibling) + opetator 

[id^='shub'] + br  exapmple

Locators 
 * 
 */