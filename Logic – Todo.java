import java.util.ArrayList;

public class Todo{
    static ArrayList<String> tasks = new ArrayList<>();
    public static  void addTasks(String tasks){
        tasks.add(tasks);
    }

    public static void addTasks(String tasks){
        tasks.add(tasks);

    }

    public static void removeTask(String tasks){
        tasks.remove(tasks);
    }

    public static void main (String[] args){
        addTasks("learn java");
        addTasks("Build ToDo app");

        System.out.println(tasks);
    }
}