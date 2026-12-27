/*
::::::::::::::::::::::: Java Script Execution Context :::::::::::::::::::::::

    --> Execution Context: 
        > Global Execution Context / Global Enviroment
        > Function Execution Context
        > Eval Execution Context

    --> Memory Creation Phase
    --> Execution Phase

    # Steps for execution :-
        > 1st step:
            Global Execution )--> allocated in "this".
        
        > 2nd Step:
            Memory phase
                +> All the variables in this phase will be undefined,
                    and function will take it's definition.
        
        > 3rd Step:
            Execution phase
                +>  All the variables in this phase will take it's value,
                    and the function will get executed in a box, and If the function,
                    has any other function called then it will create,
                    a new box having > memory phase & > execution phase.

                    After the execution is done the new box will be terminated,
                    and funtion will return the value.

*/