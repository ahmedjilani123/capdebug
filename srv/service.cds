using loopDebug from '../db/schema';

service LoopService {

    entity Employees as projection on loopDebug.Employees;

    function testForLoop() returns String;
    function testForOfLoop() returns String;
    function testForInLoop() returns String;
    function testAllLoops() returns String;
}